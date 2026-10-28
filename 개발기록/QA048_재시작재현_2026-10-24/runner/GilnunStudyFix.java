import com.android.uiautomator.core.*;
import android.graphics.Rect;
import java.io.*;
import java.util.*;
import java.util.regex.*;
import org.json.*;

public class GilnunStudyFix extends GilnunTargets {
  JSONArray results=new JSONArray();String lang;
  int[] counts() throws Exception {
    for(Node n:parse(dump()))if(n.text!=null&&n.text.contains("·")){
      Matcher m=Pattern.compile("\\d+").matcher(n.text);ArrayList<Integer> v=new ArrayList<>();while(m.find())v.add(Integer.parseInt(m.group()));
      if(v.size()==3)return new int[]{v.get(0),v.get(1)};
    }throw new Exception("Study counters not found");
  }
  void expect(String name,int learned,int review) throws Exception {
    seek("learning-undo",false);int[] c=counts();
    results.put(new JSONObject().put("case",name).put("learned",c[0]).put("review",c[1]).put("pass",c[0]==learned&&c[1]==review));
    write(new File(out,"study-"+lang+".json"),results.toString(2));capture("study-"+lang+"-"+name,dump());
    assertEquals(name+" learned",learned,c[0]);assertEquals(name+" review",review,c[1]);
  }
  void flipBack() throws Exception {seek("card-flip-front",true);click("card-flip-front");sleep(500);}
  void grade(boolean right) throws Exception {
    Rect r=object("learning-card").getBounds();int y=(r.top+Math.min(r.bottom,1960))/2;
    device.swipe(right?180:900,y,right?900:180,y,50);sleep(900);
  }
  void pronounce(String side,boolean stop) throws Exception {
    seek("pronunciation-play-"+side,true);click("pronunciation-play-"+side);
    if(stop){assertTrue("Stop not exposed",object("pronunciation-stop-"+side).waitForExists(1200));click("pronunciation-stop-"+side);}
    assertTrue("Audio not finished",object("pronunciation-stop-"+side).waitUntilGone(6000));sleep(250);
  }
  void undo() throws Exception {undo(0,0);}
  void undo(int learned,int review) throws Exception {seek("learning-undo",false);click("learning-undo");sleep(650);expect("undo-"+results.length(),learned,review);}
  public void testStudy() throws Exception {
    Configurator.getInstance().setWaitForIdleTimeout(100).setWaitForSelectorTimeout(150).setActionAcknowledgmentTimeout(150).setScrollAcknowledgmentTimeout(150);
    device=getUiDevice();device.setCompressedLayoutHeirarchy(false);out=new File(getParams().getString("out"));lang=getParams().getString("lang");
    new File(out,"ui").mkdirs();new File(out,"screenshots").mkdirs();actions=new PrintWriter(new FileOutputStream(new File(out,"study-actions.tsv"),true));
    assertTrue(object("tab-study").waitForExists(15000));click("tab-study");expect("start",0,0);
    flipBack();device.swipe(850,1500,850,900,35);sleep(300);pronounce("back",false);expect("audio-only",0,0);grade(true);expect("back-finished-right",1,0);undo();
    pronounce("front",true);expect("front-stop-only",0,0);grade(false);expect("front-stopped-left",0,1);undo();
    flipBack();pronounce("back",true);expect("back-stop-only",0,0);grade(true);expect("back-stopped-right",1,0);undo();
    flipBack();pronounce("back",false);grade(false);expect("back-finished-left",0,1);undo();
    Rect r=object("learning-card").getBounds();int y=(r.top+Math.min(r.bottom,1960))/2;device.swipe(400,y,480,y,30);sleep(700);expect("short-drag",0,0);
    click("tab-missions");sleep(300);top();JSONObject hints=new JSONObject(read(new File(out,"goals.json")));String hint=hints.getString(lang.split("-")[0]);
    UiObject hintObject=new UiObject(new UiSelector().text(hint));boolean found=false;
    for(int i=0;i<15;i++){if(hintObject.exists()){Rect h=hintObject.getBounds();if(h.height()>40&&h.bottom<2100){found=true;break;}}swipe(true);}
    capture("goal-"+lang,dump());results.put(new JSONObject().put("case","goal-hint-visible").put("pass",found));write(new File(out,"study-"+lang+".json"),results.toString(2));assertTrue("Full localized goal hint not reachable",found);
    actions.close();System.out.println("STUDY_OK "+lang+" "+results.length());
  }
  void initExtra(String name) throws Exception {
    Configurator.getInstance().setWaitForIdleTimeout(100).setWaitForSelectorTimeout(150).setActionAcknowledgmentTimeout(150).setScrollAcknowledgmentTimeout(150);
    device=getUiDevice();device.setCompressedLayoutHeirarchy(false);out=new File(getParams().getString("out"));lang=name;
    new File(out,"ui").mkdirs();new File(out,"screenshots").mkdirs();actions=new PrintWriter(new FileOutputStream(new File(out,"study-actions.tsv"),true));assertTrue(object("tab-study").waitForExists(15000));click("tab-study");
  }
  public void testSources() throws Exception {
    initExtra("sources");pronounce("front",false);grade(true);expect("front-finished-right",1,0);undo();
    flipBack();pronounce("back",false);grade(false);expect("review-seed",0,1);
    click("tab-review");seek("review-start",true);click("review-start");sleep(350);flipBack();pronounce("back",false);grade(true);expect("review-source-audio-right",1,0);undo(0,1);
    // Mission decks exclude the res_001 already queued for review, so the next
    // unknown sign is learned while that review entry remains intact.
    click("tab-missions");seek("mission-start-restaurant_order",true);click("mission-start-restaurant_order");sleep(350);flipBack();pronounce("back",false);grade(true);expect("mission-source-audio-right",1,1);
    actions.close();
  }
  public void testLastMission() throws Exception {
    initExtra("last-mission");expect("seed-seven",7,0);click("tab-missions");seek("mission-start-restaurant_order",true);click("mission-start-restaurant_order");sleep(350);
    flipBack();pronounce("back",false);grade(true);expect("last-mission-audio-complete",8,0);undo(7,0);expect("last-mission-undo",7,0);actions.close();
  }
}
