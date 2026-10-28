import com.android.uiautomator.core.*;
import android.graphics.Rect;
import java.io.*;
import java.util.*;
import org.json.*;

// QA-only UI driver. This class is never included in the application APK.
public class GilnunTargets extends GilnunAudit {
  @Override void swipe(boolean down) {
    if(object("detail-close").exists())try{
      Rect r=new UiObject(new UiSelector().className("android.widget.ScrollView").scrollable(true)).getBounds();
      int yTop=Math.max(140,r.top)+20,yBottom=Math.min(2260,r.bottom)-20;
      int travel=Math.max(50,Math.min(650,(yBottom-yTop)/2));
      int start=down?yBottom:yTop,end=down?Math.max(yTop,start-travel):Math.min(yBottom,start+travel);
      if(yBottom-yTop<80)throw new Exception("Very small detail viewport "+r.toShortString());
      device.swipe(Math.min(1010,r.right-20),start,Math.min(1010,r.right-20),end,35);
      log("swipe","detail viewport "+r.toShortString()+" "+start+"->"+end);sleep(180);return;
    }catch(Exception e){log("viewport-swipe-error",e.toString());}
    device.swipe(1010,down?1550:550,1010,down?650:1550,35);log("swipe",down?"font grid down 1550->650":"font grid up 550->1550");sleep(180);
  }
  @Override void top() throws Exception {
    for(int i=0;i<45;i++){
      UiObject o=object("language-open");
      if(o.exists()){Rect r=o.getBounds();if(r.top>=140&&r.bottom<1850&&r.height()>50)return;}
      swipe(false);
    }
    throw new Exception("Visible language control unreachable");
  }
  void seek(String id,boolean down) throws Exception {
    for(int i=0;i<45;i++){
      UiObject o=object(id);
      if(o.exists()){Rect r=o.getBounds(); int limit=2260; UiObject nav=object("tab-study"); if(nav.exists())limit=nav.getBounds().top-15; if(r.top>=140&&r.bottom<limit&&r.height()>50)return;}
      swipe(down);
    }
    throw new Exception("Visible control unreachable "+id);
  }
  @Override void language(String lang) throws Exception {
    click("tab-missions");sleep(300);top();click("language-open");click("language-"+lang);click("language-confirm");sleep(300);
    click("tab-pokedex");sleep(300);top();
  }
  void search(String query) throws Exception {
    top();seek("pokedex-search",true);
    String old=object("pokedex-search").getText(),hint=object("pokedex-search").getContentDescription();
    if(old!=null&&!old.isEmpty()&&!old.equals(hint)){
      seek("pokedex-search-clear",true);click("pokedex-search-clear");seek("pokedex-search",false);
      String cleared=object("pokedex-search").getText();assertTrue("Search clear did not empty the field",cleared.isEmpty()||cleared.equals(hint));
    }
    object("pokedex-search").setText(query);sleep(350);device.pressEnter();sleep(350);
    assertEquals("QA search input differs",query,object("pokedex-search").getText());
  }
  public void testTargets() throws Exception {
    Configurator.getInstance().setWaitForIdleTimeout(100).setWaitForSelectorTimeout(150).setActionAcknowledgmentTimeout(150).setScrollAcknowledgmentTimeout(150);
    device=getUiDevice();device.setCompressedLayoutHeirarchy(false);frameLimit=64;
    out=new File(getParams().getString("out"));new File(out,"ui").mkdirs();new File(out,"screenshots").mkdirs();
    actions=new PrintWriter(new FileOutputStream(new File(out,"actions.tsv"),true));
    String lang=getParams().getString("lang","ko");
    JSONArray catalog=new JSONArray(read(new File(out,"catalog.json")));Map<String,JSONObject> signs=new HashMap<>();
    for(int i=0;i<catalog.length();i++){JSONObject s=catalog.getJSONObject(i);signs.put(s.getString("id"),s);}
    JSONArray targets=new JSONObject(read(new File(out,"targets.json"))).getJSONArray(lang);
    File resultFile=new File(out,"grid-"+lang+"-audit.json");JSONArray results=resultFile.exists()?new JSONArray(read(resultFile)):new JSONArray();
    Set<String> seen=new HashSet<>();for(int i=0;i<results.length();i++)seen.add(results.getJSONObject(i).getString("id"));
    if(object("detail-close").exists())click("detail-close");assertTrue("App navigation not ready",object("tab-missions").waitForExists(15000));language(lang);
    for(int i=0;i<targets.length();i++){
      String id=targets.getString(i);if(seen.contains(id))continue;JSONObject sign=signs.get(id);
      search(sign.getString("pronunciationRoman").split(" / ")[0].split(" ")[0]);seek("grid-"+id,true);click("grid-"+id);
      JSONObject r=inspect(sign,lang);results.put(r);write(resultFile,results.toString(2));
      System.out.println("FONT200 "+lang+" "+id+" missing="+r.getJSONArray("missing").length()+" bottom="+r.getBoolean("reachedBottom"));
    }
    log("finished",lang+" "+results.length());actions.close();assertEquals(targets.length(),results.length());
  }
  public void testAudio() throws Exception {
    Configurator.getInstance().setWaitForIdleTimeout(100).setWaitForSelectorTimeout(150).setActionAcknowledgmentTimeout(150).setScrollAcknowledgmentTimeout(150);
    device=getUiDevice();out=new File(getParams().getString("out"));new File(out,"ui").mkdirs();new File(out,"screenshots").mkdirs();
    actions=new PrintWriter(new FileOutputStream(new File(out,"actions.tsv"),true));String lang=getParams().getString("lang","ko");
    if(object("detail-close").exists())click("detail-close");assertTrue("App navigation not ready",object("tab-missions").waitForExists(15000));language(lang);search("Keipap");seek("grid-shp_016",true);click("grid-shp_016");sleep(430);
    seek("detail-pronunciation",true);capture("detail-audio-"+lang+"-before",dump());click("detail-pronunciation");
    capture("detail-audio-"+lang+"-playing",dump());boolean stopVisible=object("detail-audio-stop").exists();
    if(stopVisible)click("detail-audio-stop");boolean stopGone=object("detail-audio-stop").waitUntilGone(3000);capture("detail-audio-"+lang+"-stopped",dump());
    click("detail-close");boolean closed=object("detail-close").waitUntilGone(2000);
    JSONObject r=new JSONObject().put("language",lang).put("signId","shp_016").put("playTapped",true).put("stopVisibleAfterPlay",stopVisible).put("stopGoneAfterStop",stopGone).put("closed",closed).put("audiblePronunciationAccuracyReviewed",false).put("at",System.currentTimeMillis());
    write(new File(out,"audio-"+lang+".json"),r.toString(2));actions.close();assertTrue("Playback stop control not observed",stopVisible);assertTrue(stopGone&&closed);
  }
}
