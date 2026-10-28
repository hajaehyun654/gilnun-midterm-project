import com.android.uiautomator.core.*;
import android.graphics.Rect;
import java.io.*;
import java.util.*;
import org.json.*;

// Local QA driver, never packaged in the application.
public class GilnunFullAudit extends GilnunRestart {
  void init(String name) throws Exception {
    Configurator.getInstance().setWaitForIdleTimeout(100).setWaitForSelectorTimeout(150).setActionAcknowledgmentTimeout(150).setScrollAcknowledgmentTimeout(150);
    device=getUiDevice();device.setCompressedLayoutHeirarchy(false);out=new File(getParams().getString("out"));lang=name;
    new File(out,"ui").mkdirs();new File(out,"screenshots").mkdirs();actions=new PrintWriter(new FileOutputStream(new File(out,"actions.tsv"),true));results=new JSONArray();
  }
  void pass(String name) throws Exception {results.put(new JSONObject().put("case",name).put("pass",true).put("at",System.currentTimeMillis()));write(new File(out,"results.json"),results.toString(2));System.out.println("PASS "+name);}
  boolean text(String value) throws Exception {return new UiObject(new UiSelector().text(value)).exists();}
  void shot(String name) throws Exception {capture(name,dump());}
  void go(String id) throws Exception {seek(id,true);sleep(650);click(id);sleep(350);}
  void horizontal(String id,String rowPrefix) throws Exception {
    for(int i=0;i<12;i++){UiObject o=object(id);if(o.exists()){Rect r=o.getBounds();if(r.left>=30&&r.right<=1050&&r.width()>70){click(id);return;}}
      Rect row=new UiObject(new UiSelector().resourceIdMatches(rowPrefix+".*")).getBounds();boolean right=id.endsWith("all");device.swipe(right?180:950,row.centerY(),right?950:180,row.centerY(),35);sleep(250);}
    throw new Exception("Horizontal chip unreachable "+id);
  }
  void questionReady() throws Exception {
    long until=System.currentTimeMillis()+15000;
    while(System.currentTimeMillis()<until){if(object("quiz-option-0").exists()&&object("quiz-option-0").isEnabled())return;sleep(100);}
    shot("question-not-ready");throw new Exception("Quiz answer not enabled");
  }
  public void testBasics() throws Exception {
    init("basics");waitStudy();expect("empty",0,0);assertFalse(object("goal-card-daily").exists());pass("Study has no mission goals");
    grade(false);expect("left",0,1);grade(true);expect("next-right",1,1);pass("Left swipe advances card and adds review");undo(0,1);undo();pass("Undo restores review swipe");
    pronounce("front",true);grade(true);expect("audio-right",1,0);undo();pass("Audio stop and right swipe work independently");
    flipBack();pronounce("back",false);grade(false);expect("back-left",0,1);undo();pass("Back face audio and left swipe");
    click("tab-review");shot("empty-review");assertFalse(object("review-start").exists());assertFalse(object("smart-start").exists());pass("Empty review and smart review states");
    click("tab-study");for(String cat:new String[]{"restaurant","emergency","shopping","leisure","review","all"}){horizontal("category-"+cat,"category-");sleep(400);if(!cat.equals("review"))assertTrue(object("learning-card").exists());else assertFalse(object("learning-card").exists());pass("Study category "+cat);}shot("study");actions.close();
  }
  public void testCatalog() throws Exception {
    init("catalog");click("tab-pokedex");search("Keipap");go("grid-shp_016");assertTrue(object("detail-close").waitForExists(5000));pass("Roman search opens matching sign");
    seek("detail-pronunciation",true);click("detail-pronunciation");assertTrue(object("detail-audio-stop").waitForExists(1500));click("detail-audio-stop");assertTrue(object("detail-audio-stop").waitUntilGone(3000));pass("Catalog pronunciation and stop");shot("detail");
    device.pressBack();assertTrue(object("detail-close").waitUntilGone(3000));assertTrue(object("tab-pokedex").exists());pass("Android Back closes detail");
    search("zzzzzzzz");shot("empty-search");assertFalse(new UiObject(new UiSelector().resourceIdMatches("grid-.*")).exists());pass("No results search");
    seek("pokedex-search-clear",false);click("pokedex-search-clear");sleep(300);horizontal("pokedex-filter-emergency","pokedex-filter-");sleep(350);shot("category-emergency");pass("Clear search and catalog category filter");
    device.pressBack();sleep(500);assertTrue(object("learning-card").exists());pass("Android Back returns from catalog to study");actions.close();
  }
  public void testSmartFirst() throws Exception {
    init("smart-first");click("tab-review");go("smart-limit-10");go("smart-start");assertTrue(object("smart-reveal").waitForExists(5000));assertFalse(object("smart-remembered").exists());pass("Smart review answer hidden before reveal");
    go("smart-reveal");go("smart-remembered");sleep(500);assertTrue(object("smart-reveal").exists());pass("Smart first answer advances without revealing next");
    seek("smart-close",false);click("smart-close");pass("Smart review can close midway");shot("smart-progress");actions.close();
  }
  public void testSmartFinish() throws Exception {
    init("smart-finish");click("tab-review");go("smart-start");assertTrue(object("smart-reveal").waitForExists(5000));pass("Smart review resumes pending card after restart");
    for(int i=0;i<5;i++){go("smart-reveal");go(i%2==0?"smart-forgotten":"smart-remembered");sleep(500);pass("Smart outcome "+i);}
    shot("smart-complete");assertFalse(object("smart-reveal").exists());assertFalse(object("smart-remembered").exists());pass("Smart review completes six frozen cards");seek("smart-close",false);click("smart-close");
    seek("smart-limit-5",false);assertFalse(object("smart-limit-5").isEnabled());pass("Daily review limit stays locked");click("tab-missions");go("goal-period-daily");shot("daily-review-goal");assertTrue(object("goal-status").getText().contains("✓"));pass("Smart completion completes daily goal");actions.close();
  }
  void quizRun(String mode,int total) throws Exception {
    if(mode.equals("speed")){
      long start=System.currentTimeMillis();assertFalse(object("quiz-option-0").exists());shot("speed-countdown");questionReady();long waited=System.currentTimeMillis()-start;assertTrue("Countdown skipped "+waited,waited>=3500);pass("Speed countdown observed "+waited+" ms");
      sleep(1900);assertTrue(object("quiz-replay").waitForExists(2000));seek("quiz-replay",true);Rect replay=object("quiz-replay").getBounds();device.click(replay.centerX(),replay.centerY());sleep(150);device.takeScreenshot(new File(out,"screenshots/speed-replay-visible.png"));sleep(1800);assertTrue(object("quiz-replay").exists());pass("Speed photo hides again after replay; visible frame saved for review");
    }
    for(int i=0;i<total;i++){
      questionReady();seek("quiz-option-0",true);click("quiz-option-0");sleep(400);assertFalse("Repeated grade enabled",object("quiz-option-0").isEnabled());
      if(mode.equals("normal")){go("quiz-next");sleep(300);}else{sleep(1800);}
      if(i==0||i==total-1)shot(mode+"-question-"+i);pass(mode+" question "+(i+1));
    }
    assertTrue(new UiObject(new UiSelector().text("퀴즈 완료!")).waitForExists(5000));pass(mode+" results reached");shot(mode+"-result");
  }
  public void testNormalQuiz() throws Exception {
    init("normal");click("tab-quiz");go("quiz-difficulty-advanced");go("quiz-category-all");quizRun("normal",15);UiObject change=new UiObject(new UiSelector().text("다른 카테고리 고르기"));change.click();sleep(400);assertTrue(object("quiz-category-all").exists());pass("Quiz result returns to selection");actions.close();
  }
  public void testSpeedQuiz() throws Exception {
    init("speed");click("tab-quiz");go("quiz-mode-speed");go("quiz-category-all");quizRun("speed",15);actions.close();
  }
  public void testMission() throws Exception {
    init("mission");click("tab-missions");go("mission-start-restaurant_order");grade(true);expect("last",8,0);click("tab-missions");go("mission-quiz-restaurant_order");quizRun("normal",8);
    click("tab-missions");top();go("goal-period-monthly");shot("monthly-complete");assertTrue(object("goal-status").getText().contains("✓"));pass("Monthly goal awarded after mission quiz finishes");actions.close();
  }
  public void testGoals() throws Exception {
    init("goals");waitStudy();for(int i=0;i<5;i++){grade(true);sleep(300);}expect("daily-five",5,0);click("tab-missions");go("goal-period-daily");assertTrue(object("goal-status").getText().contains("✓"));pass("Daily new five completed");go("goal-period-weekly");assertTrue(object("goal-status").getText().contains("✓"));pass("Weekly three distinct days completed");shot("weekly-complete");actions.close();
  }
  public void testReset() throws Exception {
    init("reset");waitStudy();grade(false);grade(true);expect("before-reset",1,1);seek("learning-restart",false);click("learning-restart");shot("reset-dialog");click("android:id/button2");expect("cancel-reset",1,1);pass("Reset cancellation preserves progress");
    click("learning-restart");click("android:id/button1");sleep(800);expect("confirmed-reset",0,1);assertTrue(object("learning-card").exists());pass("Reset clears learned and keeps review");actions.close();
  }
  public void testOnboarding() throws Exception {
    init("onboarding");assertTrue(object("language-confirm").waitForExists(12000));shot("first-language");click("language-ko");click("language-confirm");waitStudy();pass("First language confirmation opens study");
    for(String l:new String[]{"en","zh","ja","ko"}){language(l);click("tab-study");assertTrue(object("learning-card").exists());pass("Language "+l+" renders study");shot("language-"+l);}actions.close();
  }
  public void testLargeText() throws Exception {
    init("font200");waitStudy();shot("study-large");flipBack();seek("pronunciation-play-back",true);pass("Large text study back controls reachable");
    click("tab-missions");go("goal-period-weekly");go("goal-period-monthly");shot("goals-large");pass("Large text goal tabs reachable");
    click("tab-quiz");go("quiz-mode-speed");go("quiz-category-all");sleep(6500);seek("quiz-option-3",true);assertTrue(object("quiz-option-3").isEnabled());shot("quiz-large-options");pass("Large text speed quiz and last option reachable");
    click("tab-review");shot("review-large");click("tab-pokedex");search("Keipap");go("grid-shp_016");seek("detail-pronunciation",true);shot("detail-large");pass("Large text catalog detail controls reachable");click("detail-close");actions.close();
  }
  public void testRecovered() throws Exception {init("recovered");waitStudy();expect("recovered",0,2);shot("recovery");pass("Corrupt duplicate and unknown IDs recovered with review priority");actions.close();}
  public void testFuture() throws Exception {init("future");sleep(2000);assertFalse(object("tab-study").exists());assertTrue(text("Your progress could not be restored. Try again to continue."));shot("future-blocked");pass("Future storage version blocks app instead of discarding progress");actions.close();}
  public void testAllComplete() throws Exception {
    init("all-complete");assertTrue(object("tab-study").waitForExists(15000));click("tab-study");expect("all-complete",150,0);assertFalse(object("learning-card").exists());shot("all-complete");pass("All 150 learned reaches completion state");
    click("tab-review");assertFalse(object("smart-start").exists());assertFalse(object("review-start").exists());pass("No review work when all schedules are in future");
    click("tab-missions");go("goal-period-daily");assertTrue(object("goal-status").getText().contains("✓"));for(String m:new String[]{"restaurant_order","emergency_help","transit","shopping"}){seek("mission-quiz-"+m,true);assertTrue(object("mission-quiz-"+m).isEnabled());pass("Completed mission unlock "+m);}shot("missions-all-unlocked");actions.close();
  }
  public void testReviewQueue() throws Exception {
    init("review-queue");click("tab-review");go("review-start");grade(false);expect("review-left-one",0,6);grade(false);expect("review-left-two",0,6);grade(true);expect("review-right",1,5);undo(0,6);pass("Review queue rotates left and removes right; Undo restores it");shot("review-queue");actions.close();
  }
}
