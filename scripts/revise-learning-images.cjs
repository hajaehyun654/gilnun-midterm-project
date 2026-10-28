// Follow-up image revisions. Semantic image edits must come from built-in image_gen.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'..');
const folder=path.join(root,'디자인/간판_정합성보완_2026-10-23');
const production=path.join(root,'디자인/간판_전체교체_2026-10-22');
const read=p=>JSON.parse(fs.readFileSync(p,'utf8'));
const save=(p,v)=>fs.writeFileSync(p,JSON.stringify(v,null,2)+'\n');
const sha=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const rel=p=>path.relative(root,p).split(path.sep).join('/');
const [command,id,input]=process.argv.slice(2);
const jobs=read(path.join(folder,'jobs.json'));
const statePath=path.join(folder,'revisions.json');
if(command==='init'){
 if(fs.existsSync(statePath)){console.log('Revision state retained');process.exit(0);}
 const backup=path.join(folder,'before');fs.mkdirSync(backup,{recursive:true});
 for(const sub of ['images','sources','prompts','ready'])fs.mkdirSync(path.join(folder,sub),{recursive:true});
 for(const [name,file] of [['sample_signs.json','데이터/sample_signs.json'],['image_rights.json','데이터/image_rights.json'],['콘텐츠_검수.json','데이터/콘텐츠_검수.json'],['manifest.json','디자인/간판_전체교체_2026-10-22/manifest.json']])fs.copyFileSync(path.join(root,file),path.join(backup,name));
 const manifest=read(path.join(production,'manifest.json'));
 const items=jobs.map(j=>{const row=manifest.items.find(r=>r.id===j.id);const oldJpg=path.join(root,row.activePath),oldMaster=path.join(root,row.generatedPath);
 fs.copyFileSync(oldJpg,path.join(backup,j.id+'.jpg'));fs.copyFileSync(oldMaster,path.join(backup,j.id+'.png'));
 fs.writeFileSync(path.join(folder,'prompts',j.id+'.txt'),j.prompt+'\n');
 return {id:j.id,mode:j.mode,previousImageSha256:sha(oldJpg),previousMasterSha256:sha(oldMaster),status:'pending'};});
 save(statePath,{date:'2026-10-23',tool:'built-in image_gen',activated:false,items});console.log('Archived pre-revision assets; active images unchanged');
}else if(command==='register'){
 const state=read(statePath),row=state.items.find(r=>r.id===id);if(!row||!input)throw Error('Unknown ID/input');
 if(fs.readFileSync(input).subarray(0,8).toString('hex')!=='89504e470d0a1a0a')throw Error('Expected generated PNG');
 const file=path.join(folder,'sources',id+'.png');fs.copyFileSync(input,file);Object.assign(row,{generatedPath:rel(file),generatedSha256:sha(file),status:'generated'});save(statePath,state);console.log('Registered '+id);
}else if(command==='review'){
 const state=read(statePath),row=state.items.find(r=>r.id===id);if(!row||sha(path.join(root,row.generatedPath))!==row.generatedSha256)throw Error('Missing/changed generated image');Object.assign(row,{status:'reviewed',reviewNote:input});save(statePath,state);console.log('Reviewed '+id);
}else if(command==='activate'){
 const sharp=require(input||'C:/Users/wogus/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/sharp');
 const state=read(statePath);if(state.activated)throw Error('Already activated');
 if(state.items.length!==14||state.items.some(r=>r.status!=='reviewed'))throw Error('All 14 images must be visually reviewed');
 const manifestFile=path.join(production,'manifest.json'),manifest=read(manifestFile);
 const signsFile=path.join(root,'데이터/sample_signs.json'),signs=read(signsFile);
 const rightsFile=path.join(root,'데이터/image_rights.json'),rights=read(rightsFile);
 const reviewFile=path.join(root,'데이터/콘텐츠_검수.json'),review=read(reviewFile);
 const descriptions=read(path.join(folder,'text-updates.json'));
 (async()=>{for(const row of state.items){const current=manifest.items.find(r=>r.id===row.id);if(sha(path.join(root,current.activePath))!==row.previousImageSha256||sha(path.join(root,row.generatedPath))!==row.generatedSha256)throw Error('Unexpected asset change '+row.id);
 const target=path.join(folder,'ready',row.id+'.jpg');await sharp(path.join(root,row.generatedPath)).rotate().resize({width:1600,height:1600,fit:'inside',withoutEnlargement:true}).jpeg({quality:90,chromaSubsampling:'4:4:4'}).toFile(target);row.activeSha256=sha(target);}
 for(const row of state.items){const current=manifest.items.find(r=>r.id===row.id),ledger=rights.find(r=>r.signId===row.id),entry=review.items.find(r=>r.signId===row.id);
 const refinements=fs.readdirSync(path.join(folder,'prompts')).filter(n=>n.startsWith(row.id+'-')&&n.endsWith('.txt')).map(n=>rel(path.join(folder,'prompts',n)));
 current.revisions??=[];current.revisions.push({date:state.date,previousActiveSha256:row.previousImageSha256,previousMasterSha256:row.previousMasterSha256,promptPath:rel(path.join(folder,'prompts',row.id+'.txt')),refinementPrompts:refinements,mode:row.mode,reviewNote:row.reviewNote});
 fs.copyFileSync(path.join(root,row.generatedPath),path.join(root,current.generatedPath));fs.copyFileSync(path.join(folder,'ready',row.id+'.jpg'),path.join(root,current.activePath));
 Object.assign(current,{generatedSha256:row.generatedSha256,activeSha256:row.activeSha256,status:'reviewed',review:{method:'visual inspection',mainText:row.id==='shp_035'?'흡연부스 / 금연구역':current.primaryText,note:row.reviewNote}});
 ledger.generationHistory??=[];ledger.generationHistory.push({...ledger.generation,sha256:ledger.sha256});
 Object.assign(ledger,{sha256:row.activeSha256,generation:{tool:'built-in image_gen',mode:row.mode,promptPath:rel(path.join(folder,'prompts',row.id+'.txt')),refinementPrompts:refinements,masterPath:current.generatedPath,masterSha256:row.generatedSha256,...(row.mode==='edit'?{sourceArchivePath:rel(path.join(folder,'before',row.id+'.jpg')),sourceSha256:row.previousImageSha256}:{})},notes:'2026-10-23 정합성 검토 후 보완한 학습용 합성 간판. '+row.reviewNote});
 if(row.mode==='generate')Object.assign(ledger,{sourceUrl:row.generatedPath,author:'Gilnun / built-in image_gen',license:'Project-generated educational asset',evidence:rel(path.join(folder,'prompts',row.id+'.txt')),status:'approved'});
 Object.assign(entry,{imageSha256:row.activeSha256,imageStatus:'screened',imageNote:ledger.notes});
 }
 for(const update of descriptions){const sign=signs.find(s=>s.id===update.id);for(const key of ['description','summary'])if(update[key])Object.assign(sign[key],update[key]);const entry=review.items.find(r=>r.signId===update.id);entry.changedFields=[...new Set([...entry.changedFields,...Object.keys(update).filter(k=>k!=='id')])];entry.contentNote='2026-10-23 이미지와 설명 범위 정합성 보완.';}
 for(const sign of signs){const entry=review.items.find(r=>r.signId===sign.id);entry.recordSha256=crypto.createHash('sha256').update(JSON.stringify(sign)).digest('hex');}
 review.reviewScope+=' 2026-10-23 정합성 보완: 이미지 14개 및 포장마차 설명 보완. 전체 150개 후속 육안 검토는 별도 결과 파일에 기록.';
 save(signsFile,signs);save(rightsFile,rights);save(reviewFile,review);save(manifestFile,manifest);
 const htmlFile=path.join(root,'index.html'),html=fs.readFileSync(htmlFile,'utf8');if(!/const SIGNS_DATA = \[[\s\S]*?\n\];/.test(html))throw Error('HTML data block missing');fs.writeFileSync(htmlFile,html.replace(/const SIGNS_DATA = \[[\s\S]*?\n\];/,'const SIGNS_DATA = '+JSON.stringify(signs,null,2)+';'));
 state.activated=true;save(statePath,state);
 execFileSync(process.execPath,[path.join(root,'mobile/scripts/prepare-content.cjs')],{cwd:root,stdio:'inherit'});
 execFileSync(process.execPath,[path.join(root,'scripts/build-sign-image-gallery.cjs')],{cwd:root,stdio:'inherit'});
 console.log('Revised 14 images and synchronized text, HTML and mobile assets');})().catch(e=>{console.error(e);process.exitCode=1;});
}else throw Error('Use init, register ID PNG, review ID NOTE, activate');
