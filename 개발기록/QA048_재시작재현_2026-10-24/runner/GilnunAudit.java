import com.android.uiautomator.testrunner.UiAutomatorTestCase;
import com.android.uiautomator.core.*;
import android.graphics.Rect;
import android.util.Xml;
import org.xmlpull.v1.XmlPullParser;
import org.json.*;
import java.io.*;
import java.util.*;
import java.util.regex.*;

public class GilnunAudit extends UiAutomatorTestCase {
  File out; UiDevice device; PrintWriter actions; int frameLimit=12;
  static class Node { String id,text,pkg; Rect b; boolean enabled; }
  String read(File file) throws Exception { ByteArrayOutputStream b=new ByteArrayOutputStream(); try(InputStream in=new FileInputStream(file)){byte[] buf=new byte[8192];int n;while((n=in.read(buf))>0)b.write(buf,0,n);}return b.toString("UTF-8"); }
  void write(File file,String text) throws Exception {try(Writer w=new OutputStreamWriter(new FileOutputStream(file),"UTF-8")){w.write(text);}}
  void log(String action,String detail) {actions.println(System.currentTimeMillis()+"\t"+action+"\t"+detail);actions.flush();}
  Rect rect(String s) {Matcher m=Pattern.compile("-?\\d+").matcher(s);int[] a=new int[4];int i=0;while(m.find()&&i<4)a[i++]=Integer.parseInt(m.group());return new Rect(a[0],a[1],a[2],a[3]);}
  List<Node> parse(String xml) throws Exception {List<Node> nodes=new ArrayList<>();XmlPullParser p=Xml.newPullParser();p.setInput(new StringReader(xml));int e;while((e=p.next())!=XmlPullParser.END_DOCUMENT){if(e==XmlPullParser.START_TAG&&p.getName().equals("node")){Node n=new Node();n.id=p.getAttributeValue(null,"resource-id");n.text=p.getAttributeValue(null,"text");n.pkg=p.getAttributeValue(null,"package");n.b=rect(p.getAttributeValue(null,"bounds"));n.enabled="true".equals(p.getAttributeValue(null,"enabled"));nodes.add(n);}}return nodes;}
  String dump() throws Exception {File temp=new File("/data/local/tmp/gilnun4lang-current.xml");device.dumpWindowHierarchy("gilnun4lang-current.xml");if(!temp.exists())throw new Exception("No hierarchy at "+temp);return read(temp);}
  UiObject object(String id) {return new UiObject(new UiSelector().resourceId(id));}
  void click(String id) throws Exception {UiObject o=object(id);if(!o.exists()||!o.isEnabled())throw new Exception("Missing/disabled "+id);Rect r=o.getBounds();device.click(r.centerX(),r.centerY());log("tap",id+" "+r.toShortString());sleep(180);}
  void tap(Node n) throws Exception {device.click(n.b.centerX(),n.b.centerY());log("tap",n.id+" "+n.b.toShortString());}
  void swipe(boolean down) {device.swipe(1010,down?2040:620,1010,down?1240:2090,35);log("swipe",down?"down 2040->1240":"up 620->2090");sleep(180);}
  void top() throws Exception {for(int i=0;i<40;i++){UiObject o=object("language-open");if(o.exists()){Rect r=o.getBounds();if(r.top>=140&&r.bottom<550&&r.height()>50)return;}swipe(false);}throw new Exception("Top unreachable");}
  void language(String lang) throws Exception {click("tab-missions");sleep(300);top();click("language-open");click("language-"+lang);click("language-confirm");sleep(300);click("tab-pokedex");sleep(300);top();UiObject clear=object("pokedex-search-clear");if(clear.exists())click("pokedex-search-clear");}
  List<Node> capture(String tag,String xml) throws Exception {write(new File(out,"ui/"+tag+".xml"),xml);if(!device.takeScreenshot(new File(out,"screenshots/"+tag+".png")))throw new Exception("Screenshot failed "+tag);log("capture",tag);return parse(xml);}
  String signature(List<Node> nodes){StringBuilder b=new StringBuilder();for(Node n:nodes)if("com.gilnun.app".equals(n.pkg)&&n.text!=null&&!n.text.isEmpty()&&n.b.height()>0)b.append(n.text).append(n.b.toShortString());return b.toString();}
  Set<String> texts(List<Node> nodes){Set<String> t=new HashSet<>();for(Node n:nodes)if("com.gilnun.app".equals(n.pkg)&&n.text!=null&&n.b.height()>0&&n.b.top>=100&&n.b.bottom<=2340)t.add(n.text.trim());return t;}
  JSONObject inspect(JSONObject sign,String lang) throws Exception {
    String id=sign.getString("id");sleep(430);if(!object("detail-close").exists())throw new Exception("Detail not opened "+id);
    ArrayList<String> expected=new ArrayList<>();expected.add(sign.getString("nameKorean"));expected.add(sign.getString("pronunciationRoman"));expected.add(sign.getJSONObject("summary").getString(lang));expected.add(sign.getJSONObject("description").getString(lang));JSONArray tips=sign.getJSONObject("visitTips").getJSONArray(lang);for(int i=0;i<tips.length();i++)expected.add("• "+tips.getString(i));
    Set<String> found=new HashSet<>();JSONArray shots=new JSONArray();String previous="";boolean bottom=false;boolean photoError=false;
    for(int frame=0;frame<frameLimit;frame++){
      String xml=dump();List<Node> nodes=parse(xml);String sig=signature(nodes);if(frame>0&&sig.equals(previous)){bottom=true;break;}
      String tag="all-"+lang+"-"+id+"-"+String.format("%02d",frame);capture(tag,xml);shots.put(tag+".png");found.addAll(texts(nodes));previous=sig;
      for(Node n:nodes)if(n.text!=null&&n.text.matches(".*(Could not display|无法显示|表示できません|표시하지 못).*"))photoError=true;
      swipe(true);
    }
    JSONArray missing=new JSONArray();for(String t:expected)if(!found.contains(t.trim()))missing.put(t);
    click("detail-close");sleep(320);boolean closed=!object("detail-close").exists();
    return new JSONObject().put("id",id).put("language",lang).put("opened",true).put("closed",closed).put("reachedBottom",bottom).put("missing",missing).put("photoError",photoError).put("screenshots",shots).put("checkedFieldCount",expected.size()).put("at",System.currentTimeMillis());
  }
  public void testAll() throws Exception {
    Configurator.getInstance().setWaitForIdleTimeout(100).setWaitForSelectorTimeout(150).setActionAcknowledgmentTimeout(150).setScrollAcknowledgmentTimeout(150);
    device=getUiDevice();device.setCompressedLayoutHeirarchy(false);
    out=new File(getParams().getString("out","/data/local/tmp/gilnun4lang"));new File(out,"ui").mkdirs();new File(out,"screenshots").mkdirs();actions=new PrintWriter(new FileOutputStream(new File(out,"actions.tsv"),true));
    String lang=getParams().getString("lang","ko");int max=Integer.parseInt(getParams().getString("max","150"));
    JSONArray catalog=new JSONArray(read(new File(out,"catalog.json")));Map<String,JSONObject> signs=new HashMap<>();for(int i=0;i<catalog.length();i++){JSONObject s=catalog.getJSONObject(i);signs.put(s.getString("id"),s);}
    File resultFile=new File(out,"grid-"+lang+"-audit.json");JSONArray results=resultFile.exists()?new JSONArray(read(resultFile)):new JSONArray();Set<String> seen=new HashSet<>();for(int i=0;i<results.length();i++)seen.add(results.getJSONObject(i).getString("id"));
    if(object("detail-close").exists())click("detail-close");language(lang);
    int noNew=0;
    while(seen.size()<max&&noNew<45){
      List<Node> nodes=parse(dump());ArrayList<Node> candidates=new ArrayList<>();for(Node n:nodes)if(n.id!=null&&n.id.startsWith("grid-")&&!seen.contains(n.id.substring(5))&&n.b.top>=140&&n.b.bottom<=2165&&n.b.height()>160)candidates.add(n);
      if(candidates.isEmpty()){noNew++;swipe(true);continue;}noNew=0;
      for(Node tile:candidates){if(seen.size()>=max)break;String id=tile.id.substring(5);tap(tile);JSONObject result=inspect(signs.get(id),lang);results.put(result);seen.add(id);write(resultFile,results.toString(2));System.out.println("DETAIL "+lang+" "+seen.size()+"/"+max+" "+id+" missing="+result.getJSONArray("missing").length()+" bottom="+result.getBoolean("reachedBottom"));}
    }
    log("finished",lang+" "+seen.size());actions.close();assertEquals("Incomplete detail traversal",max,seen.size());
  }
}
