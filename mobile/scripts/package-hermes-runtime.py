"""Package the pinned Hermes runtime; keep upstream Java classes and headers.

Requires both build-hermes-runtime.ps1 variants and all four Android ABIs.
No application data or installed SDK binaries are modified.
"""
import argparse,hashlib,json,pathlib,re,shutil,subprocess,zipfile

p=argparse.ArgumentParser()
p.add_argument('--source-root',type=pathlib.Path,required=True)
p.add_argument('--sdk-root',type=pathlib.Path,required=True)
p.add_argument('--gradle-cache',type=pathlib.Path,required=True)
a=p.parse_args()
app=pathlib.Path(__file__).resolve().parent.parent
version='250829098.0.17'
base='hermes-android-'+version
original=a.gradle_cache/'modules-2/files-2.1/com.facebook.hermes/hermes-android'/version
stage=a.source_root/'aar-stage'
stage.mkdir(parents=True,exist_ok=True)
strip=a.sdk_root/'ndk/27.1.12297006/toolchains/llvm/prebuilt/windows-x86_64/bin/llvm-strip.exe'
nm=strip.with_name('llvm-nm.exe')
sha=lambda b:hashlib.sha256(b).hexdigest()
archive_sha=sha((a.source_root/'source.tar.gz').read_bytes())
assert archive_sha=='37e91915c67ce0c457f69b2de00fcaf28fcf755ab7de6e4f33f1d6ee9efcffed','Source archive mismatch'
manifest={'schemaVersion':1,'upstreamVersion':version,'reactNativeVersion':'0.86.3','hermesCompilerVersion':version,'mavenGroup':'com.gilnun.hermes','sourceUrl':'https://codeload.github.com/facebook/hermes/tar.gz/refs/tags/hermes-v'+version,'sourceArchiveSha256':archive_sha,'toolchain':{'ndk':'27.1.12297006','cmake':'3.31.6','minSdk':24},'cmake':{'HERMES_ALLOW_BOOST_CONTEXT':'0','HERMES_IS_ANDROID':'ON','HERMES_ENABLE_INTL':'ON'},'variants':{}}
manifest['jsiHeaders']={}
for header in ['jsi.h','jsi-inl.h','instrumentation.h','hermes-interfaces.h']:
 source_header=(a.source_root/'API/jsi/jsi'/header).read_bytes()
 installed_header=(app/'node_modules/react-native/ReactCommon/jsi/jsi'/header).read_bytes()
 assert source_header==installed_header,'Hermes/React Native JSI header mismatch: '+header
 manifest['jsiHeaders'][header]=sha(source_header)
metadata=json.loads(next(original.rglob(base+'.module')).read_text(encoding='utf-8-sig'))
for variant in ['release','debug']:
 inputs={};libs={}
 for abi in ['x86_64','arm64-v8a','armeabi-v7a','x86']:
  build=a.source_root/(('build-' if variant=='release' else 'build-debug-')+abi)
  cache=(build/'CMakeCache.txt').read_text(encoding='utf-8-sig')
  assert 'HERMES_ALLOW_BOOST_CONTEXT:STRING=0' in cache,'Boost.Context must be disabled'
  assert ('HERMES_ENABLE_DEBUGGER:BOOL='+('OFF' if variant=='release' else 'ON')) in cache,'Debugger variant mismatch'
  native=build/'lib/libhermesvm.so'
  with native.open('rb') as elf:
   header=elf.read(20)
  elf_class,elf_machine={'x86_64':(2,62),'arm64-v8a':(2,183),'armeabi-v7a':(1,40),'x86':(1,3)}[abi]
  assert header[:4]==b'\x7fELF' and header[4]==elf_class and header[5]==1 and int.from_bytes(header[18:20],'little')==elf_machine,'ELF architecture mismatch: '+abi
  symbols=subprocess.check_output([str(nm),'--defined-only',str(native)],text=True)
  assert 'hoost_make_fcontext' not in symbols and 'hoost_jump_fcontext' not in symbols,'Fiber assembly remains'
  assert 'SerialExecutor' in symbols,'Thread-based StackExecutor missing'
  staged=build/'gilnun-package/libhermesvm.so';staged.parent.mkdir(exist_ok=True)
  subprocess.run([str(strip),'--strip-unneeded','-o',str(staged),str(native)],check=True)
  notes=subprocess.check_output([str(strip.with_name('llvm-readelf.exe')),'-n',str(staged)],text=True)
  build_id=re.search(r'Build ID: (\w+)',notes).group(1)
  libs[abi]=staged.read_bytes();inputs[abi]={'sha256':sha(libs[abi]),'bytes':len(libs[abi]),'buildId':build_id,'elfClass':elf_class,'elfMachine':elf_machine,'boostContextSymbolsAbsent':True,'serialExecutorPresent':True}
 upstream=next(original.rglob(base+'-'+variant+'.aar'))
 expected=next(v['files'][0]['sha256'] for v in metadata['variants'] if v.get('attributes',{}).get('com.android.build.api.attributes.BuildTypeAttr')==variant and v.get('attributes',{}).get('org.gradle.category')=='library')
 assert sha(upstream.read_bytes())==expected,'Upstream AAR mismatch'
 target=stage/(variant+'.aar')
 public_headers_checked=0
 with zipfile.ZipFile(upstream) as src,zipfile.ZipFile(target,'w',zipfile.ZIP_DEFLATED,6) as dst:
  for entry in src.infolist():
   value=src.read(entry)
   prefix='prefab/modules/hermesvm/include/'
   if entry.filename.startswith(prefix) and entry.filename.endswith('.h'):
    source_header=a.source_root/'API'/entry.filename[len(prefix):]
    if source_header.exists():
     assert source_header.read_bytes()==value,'Upstream public header differs from runtime source: '+entry.filename
     public_headers_checked+=1
   for abi,data in libs.items():
    if entry.filename in ['jni/'+abi+'/libhermesvm.so','prefab/modules/hermesvm/libs/android.'+abi+'/libhermesvm.so']:value=data
   entry.compress_type=zipfile.ZIP_DEFLATED
   dst.writestr(entry,value)
 assert public_headers_checked>0,'No upstream public headers were verified'
 manifest['variants'][variant]={'sha256':sha(target.read_bytes()),'bytes':target.stat().st_size,'upstreamAarSha256':expected,'publicHeadersVerified':public_headers_checked,'libraries':inputs}
# Content-addressed Maven coordinates prevent Gradle from reusing an older
# candidate AAR under an unchanged released version.
fork=version+'-gilnun-serial-'+sha((stage/'release.aar').read_bytes()+(stage/'debug.aar').read_bytes())[:12]
manifest['mavenVersion']=fork
out=app/'vendor/hermes/maven/com/gilnun/hermes/hermes-android'/fork
out.mkdir(parents=True,exist_ok=True)
upstream_base=base
base='hermes-android-'+fork
for variant in ['release','debug']:
 target=out/(base+'-'+variant+'.aar')
 shutil.copyfile(stage/(variant+'.aar'),target)
 manifest['variants'][variant]['aar']=str(target.relative_to(app/'vendor/hermes')).replace('\\','/')
metadata['component']['group']='com.gilnun.hermes'
metadata['component']['version']=fork
metadata['variants']=[v for v in metadata['variants'] if v.get('attributes',{}).get('org.gradle.category')=='library']
for v in metadata['variants']:
 variant='release' if v['attributes']['com.android.build.api.attributes.BuildTypeAttr']=='release' else 'debug'
 file=out/(base+'-'+variant+'.aar');content=file.read_bytes()
 for f in v['files']:
  f.update(name=file.name,url=file.name,size=len(content))
  for h in ['sha512','sha256','sha1','md5']:f[h]=hashlib.new(h,content).hexdigest()
(out/(base+'.module')).write_text(json.dumps(metadata,indent=2)+'\n',encoding='utf-8')
pom=next(original.rglob(upstream_base+'.pom')).read_text(encoding='utf-8-sig').replace('<groupId>com.facebook.hermes</groupId>','<groupId>com.gilnun.hermes</groupId>').replace('<version>'+version+'</version>','<version>'+fork+'</version>')
(out/(base+'.pom')).write_text(pom,encoding='utf-8')
(app/'vendor/hermes/runtime-manifest.json').write_text(json.dumps(manifest,indent=2)+'\n',encoding='utf-8')
(app/'vendor/hermes/LICENSE').write_bytes((a.source_root/'LICENSE').read_bytes())
print(json.dumps(manifest,indent=2))
