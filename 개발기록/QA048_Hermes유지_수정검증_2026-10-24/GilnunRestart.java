import com.android.uiautomator.core.*;
import java.io.*;
import org.json.*;

public class GilnunRestart extends GilnunStudyFix {
  String user;
  @Override void click(String id) throws Exception {
    UiObject control=object(id);
    assertTrue("Control did not become visible "+id,control.waitForExists(5000));
    long deadline=System.currentTimeMillis()+5000;
    while(!control.isEnabled()&&System.currentTimeMillis()<deadline)sleep(100);
    super.click(id);
  }
  String shell(String command) throws Exception {
    Process p=Runtime.getRuntime().exec(new String[]{"/system/bin/sh","-c",command});
    ByteArrayOutputStream b=new ByteArrayOutputStream();byte[] buf=new byte[8192];int n;
    while((n=p.getInputStream().read(buf))>0)b.write(buf,0,n);
    int code=p.waitFor();String result=b.toString("UTF-8").trim();
    if(code!=0&&!command.startsWith("pidof"))throw new Exception("Shell "+code+": "+command+" "+result);
    return result;
  }
  String pid() throws Exception {return shell("pidof com.gilnun.app");}
  @Override void pronounce(String side,boolean stop) throws Exception {
    seek("pronunciation-play-"+side,true);click("pronunciation-play-"+side);
    assertTrue("Audio did not enter playback",object("pronunciation-stop-"+side).waitForExists(1500));
    if(stop)click("pronunciation-stop-"+side);
    assertTrue("Audio did not finish",object("pronunciation-stop-"+side).waitUntilGone(6000));sleep(250);
  }
  void waitStudy() throws Exception {
    assertTrue("Study tab not ready",object("tab-study").waitForExists(30000));
    click("tab-study");assertTrue("Study card not ready",object("learning-card").waitForExists(15000));
  }
  public void testRestarts() throws Exception {
    Configurator.getInstance().setWaitForIdleTimeout(100).setWaitForSelectorTimeout(150).setActionAcknowledgmentTimeout(150).setScrollAcknowledgmentTimeout(150);
    device=getUiDevice();device.setCompressedLayoutHeirarchy(false);
    out=new File(getParams().getString("out"));new File(out,"ui").mkdirs();new File(out,"screenshots").mkdirs();
    actions=new PrintWriter(new FileOutputStream(new File(out,"restart-actions.tsv"),true));
    user=getParams().getString("user");assertTrue("Invalid QA user",user.matches("[1-9][0-9]+"));
    assertEquals("Wrong foreground user",user,shell("am get-current-user"));
    String mode=getParams().getString("mode");int start=Integer.parseInt(getParams().getString("start","0"));
    int count=Integer.parseInt(getParams().getString("count","8"));JSONArray attempts=new JSONArray();
    waitStudy();String targetLanguage=getParams().getString("lang","ko");
    if(mode.equals("audio")){language(targetLanguage);click("tab-study");}
    for(int i=start;i<start+count;i++){
      JSONObject a=new JSONObject().put("attempt",i+1).put("mode",mode).put("language",targetLanguage).put("startedAt",System.currentTimeMillis());
      try{
        waitStudy();
        if(mode.equals("audio")){
          seek("learning-undo",false);int[] initial=counts();
          boolean back=(i%4)>=2,stop=(i%2)==1,right=(i%8)<4;
          if(back)flipBack();pronounce(back?"back":"front",stop);
          seek("learning-undo",false);int[] audioOnly=counts();assertEquals("Audio changed learned count",initial[0],audioOnly[0]);assertEquals("Audio changed review count",initial[1],audioOnly[1]);
          grade(right);seek("learning-undo",false);int[] graded=counts();
          assertEquals("Swipe learned not applied",initial[0]+(right?1:0),graded[0]);assertEquals("Swipe review not applied",initial[1]+(right?0:1),graded[1]);
          a.put("audioSide",back?"back":"front").put("audioPlaybackObserved",true).put("audioStop",stop).put("swipe",right?"right":"left");
        }
        seek("learning-undo",false);int[] expected=counts();a.put("beforeLearned",expected[0]).put("beforeReview",expected[1]);
        String oldPid=pid();a.put("pidBefore",oldPid);assertTrue("Missing process before restart",!oldPid.isEmpty());
        if(mode.equals("warm")){device.pressHome();sleep(1000);}
        else{shell("am force-stop --user "+user+" com.gilnun.app");sleep(350);assertEquals("Process survived force-stop","",pid());}
        long launched=System.currentTimeMillis();String launch=shell("am start --user "+user+" -n com.gilnun.app/.MainActivity");a.put("launch",launch);
        waitStudy();a.put("readyMs",System.currentTimeMillis()-launched);String newPid=pid();a.put("pidAfterReady",newPid);
        assertTrue("Missing process after ready",!newPid.isEmpty());if(mode.equals("warm"))assertEquals("Warm resume replaced process",oldPid,newPid);else assertFalse("Cold start reused PID",oldPid.equals(newPid));
        long remaining=8000-(System.currentTimeMillis()-launched);if(remaining>0)sleep(remaining);
        assertEquals("Process exited after initial ready",newPid,pid());
        String maps=shell("su 0 cat /proc/"+newPid+"/maps");a.put("gwpAsanMappingsPresent",maps.contains("GWP-ASan"));
        seek("learning-undo",false);int[] actual=counts();a.put("afterLearned",actual[0]).put("afterReview",actual[1]);
        assertEquals("Learned count lost on restart",expected[0],actual[0]);assertEquals("Review count lost on restart",expected[1],actual[1]);
        a.put("survivedMs",System.currentTimeMillis()-launched).put("pass",true);
        if(i==start||i==start+count-1)capture(mode+"-"+(i+1),dump());
      }catch(Throwable error){a.put("pass",false).put("error",error.toString());attempts.put(a);write(new File(out,"results.json"),attempts.toString(2));try{capture("failure-"+(i+1),dump());}catch(Throwable ignored){}throw new RuntimeException(error);}
      attempts.put(a);write(new File(out,"results.json"),attempts.toString(2));System.out.println("RESTART "+mode+" "+(i+1)+" PASS pid="+a.getString("pidAfterReady")+" ready="+a.getLong("readyMs"));
    }
    actions.close();
  }
}
