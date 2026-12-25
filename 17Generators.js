// Generators are special functions in JavaScript that uses * and can pause their execution 
// (via yield) and resume later—instead of running straight through to a single return.
function* countSteps() {  //1
  console.log("Running step 1");
  yield 1; // pauses here and sends 1 out

  console.log("Running step 2");
  yield 2; // pauses here and sends 2 out

  console.log("All done");
  return 3; // final value; marks the generator as finished
}
// Calling it does NOT run the code yet; it returns a generator object
const gen = countSteps();

console.log(gen.next()); // { value: 1, done: false } -> runs until first yield
console.log(gen.next()); // { value: 2, done: false } -> resumes until second yield
console.log(gen.next()); // { value: 3, done: true }  -> finishes and returns 3

///////////
function* checkOutFlow() {         //2
  console.log("Starting checkout flow");
  yield "Step 1: Add items to cart";
  console.log("Step 1 completed");  
  yield "Step 2: Enter shipping information";
  console.log("Step 2 completed");
  yield "Step 3: Enter payment information";
  console.log("Step 3 completed");
  return "Checkout complete!";
}   
const checkout = checkOutFlow();
console.log(checkout.next());
console.log(checkout.next());
console.log(checkout.next());
console.log(checkout.next());

///////////

function* userOnboarding() {   //3
  console.log("Starting user onboarding");
  yield "Step 1: Create an account";
  console.log("Step 1 completed");
  yield "Step 2: Verify email address";
  console.log("Step 2 completed");
  yield "Step 3: Set up profile";
  console.log("Step 3 completed");
  return "User onboarding complete!";
}
const onboarding = userOnboarding();
console.log(onboarding.next());
console.log(onboarding.next());
console.log(onboarding.next());
console.log(onboarding.next());

/////////

function* taskManager() {   //4
  console.log("Starting task manager");
  yield "Task 1: Write code"; 
  console.log("Task 1 completed");
  yield "Task 2: Test code";
  console.log("Task 2 completed"); 
  yield "Task 3: Deploy code";
  console.log("Task 3 completed");
  return "All tasks completed!";
}
const tasks = taskManager();
console.log(tasks.next());
console.log(tasks.next());
console.log(tasks.next());
console.log(tasks.next());

/////////

function* dataFetcher() {   //5
  console.log("Starting data fetcher");
  yield "Fetching user data"; 
  console.log("User data fetched");
  yield "Fetching product data"; 
  console.log("Product data fetched");
  yield "Fetching order data";
  console.log("Order data fetched");
  return "All data fetched!";
}
const fetcher = dataFetcher();
console.log(fetcher.next());
console.log(fetcher.next());
console.log(fetcher.next());
console.log(fetcher.next());
////////

function* apiRequest() {   //6
  console.log("Starting API request");
  yield "Sending request to server";
  console.log("Request sent");
  yield "Waiting for response";
  console.log("Response received");
  yield "Processing response";
  console.log("Response processed");
  return "API request complete!";
}
const request = apiRequest();
console.log(request.next());
console.log(request.next());
console.log(request.next());
console.log(request.next());

////////

function* fileUploader() {   //7
  console.log("Starting file uploader");
  yield "Uploading file";   
  console.log("File uploaded");
  yield "Verifying upload"; 
  console.log("Upload verified");
  yield "Finalizing upload";
  console.log("Upload finalized");
  return "File upload complete!";
}
const uploader = fileUploader();
console.log(uploader.next());
console.log(uploader.next());
console.log(uploader.next());
console.log(uploader.next());

/////////

/////////
function* emailSender() {   //8
  console.log("Starting email sender");
  yield "Composing email";   
  console.log("Email composed");
  yield "Sending email";
  console.log("Email sent");
  yield "Confirming delivery";
  console.log("Delivery confirmed");
  return "Email sending complete!";
}
const sender = emailSender();
console.log(sender.next());
console.log(sender.next());
console.log(sender.next());
console.log(sender.next());
////////


////////
function* infiniteCounter() {   //9
  console.log("Starting infinite counter");
  yield 1;
  console.log("wont run");
  yield 2;
  console.log("will run");
  return 3;
}
const counter = infiniteCounter();
console.log(counter.next());
console.log(counter.next());
console.log(counter.next());

//////////

function* hp() {   //10
  console.log("Starting hp");
  yield 1;
  console.log("wont run");
  yield 2;
  console.log("will run");
  return 3;
} 
const hpcounter = hp();
console.log(hpcounter.next());
console.log(hpcounter.next());
console.log(hpcounter.next());

//////////

function* dell() {   //11
  console.log("Starting dell");
  yield 1;
  console.log("wont run");
  yield 2;
  console.log("will run");
  return 3;
} 
const dellCounter = dell();
console.log(dellCounter.next());
console.log(dellCounter.next());
console.log(dellCounter.next());
////////

////////
function* jobApplication() {   //12
  console.log("Starting job application");
  yield "Submitting application";
  console.log("Application submitted");
  yield "Waiting for response";
  console.log("Response received");
  yield "Interview scheduled";
  console.log("Interview scheduled");
  return "Job application complete!";
}
const application = jobApplication();
console.log(application.next());
console.log(application.next());
console.log(application.next());
console.log(application.next());
////////

////////
function *orderProcess() {   //13
  console.log("Starting order process");
  yield "Placing order";
  console.log("Order placed");
  yield "Processing payment";
  console.log("Payment processed");
  yield "Shipping order";
  console.log("Order shipped");
  return "Order process complete!";
} 
const order = orderProcess();
console.log(order.next());
console.log(order.next());
console.log(order.next());
console.log(order.next());  
////////

////////
function* quizSession() {   //14
  console.log("Starting quiz session");
  yield "Question 1: What is JavaScript?";
  console.log("Answered Question 1");
  yield "Question 2: What is a closure?";
  console.log("Answered Question 2");
  yield "Question 3: What is a promise?";
  console.log("Answered Question 3");
  return "Quiz session complete!";
}
const quiz = quizSession();
console.log(quiz.next());
console.log(quiz.next());
console.log(quiz.next());
console.log(quiz.next()); 
////////

////////
function* passwordReset() {   //15
  console.log("Starting password reset");
  yield "Step 1: Enter email address";
  console.log("Email address entered");
  yield "Step 2: Verify identity";
  console.log("Identity verified");
  yield "Step 3: Set new password";
  console.log("New password set");
  return "Password reset complete!";
}
const reset = passwordReset();
console.log(reset.next());
console.log(reset.next());
console.log(reset.next());
console.log(reset.next()); 
///////

//////
function* dataProcessing() {   //16
  console.log("Starting data processing");
  yield "Step 1: Load data";
  console.log("Data loaded");
  yield "Step 2: Clean data";
  console.log("Data cleaned");
  yield "Step 3: Analyze data";
  console.log("Data analyzed");
  return "Data processing complete!";
}
const processing = dataProcessing();
console.log(processing.next());
console.log(processing.next());
console.log(processing.next());
console.log(processing.next());
///////

function* foodOrderTracker() {   //17
  console.log("Starting food order tracker");
  yield "Order placed";
  console.log("Order placed");
  yield "Order being prepared";
  console.log("Order being prepared");
  yield "Order ready for pickup";
  console.log("Order ready for pickup");
  return "Order complete!";
}
const tracker = foodOrderTracker();
console.log(tracker.next());
console.log(tracker.next());
console.log(tracker.next());
console.log(tracker.next());
////////
function* movieTicketBooking() {   //18
  console.log("Starting movie ticket booking");
  yield "Selecting movie";
  console.log("Movie selected");
  yield "Choosing seats";
  console.log("Seats chosen");
  yield "Making payment";
  console.log("Payment made");
  return "Ticket booking complete!";
}
const booking = movieTicketBooking();
console.log(booking.next());
console.log(booking.next());
console.log(booking.next());
console.log(booking.next());
////////

///////
function* onlineCourseEnrollment() {   //19
  console.log("Starting online course enrollment");
  yield "Selecting course";
  console.log("Course selected");
  yield "Filling enrollment form";
  console.log("Enrollment form filled");
  yield "Making payment";
  console.log("Payment made");
  return "Course enrollment complete!";
}
const enrollment = onlineCourseEnrollment();
console.log(enrollment.next());
console.log(enrollment.next());
console.log(enrollment.next());
console.log(enrollment.next());
////////

/////////
function* travelBooking() {   //20
  console.log("Starting travel booking");
  yield "Searching for flights";
  console.log("Flights found");
  yield "Selecting flight";
  console.log("Flight selected");
  yield "Making payment";
  console.log("Payment made");
  return "Travel booking complete!";
}
const travel = travelBooking();
console.log(travel.next());
console.log(travel.next());
console.log(travel.next());
console.log(travel.next());
///////////

//////////
function* gymWorkout() {   //21
  console.log("Starting gym workout");
  yield "Warm-up exercises";
  console.log("Warm-up completed");
  yield "Strength training";
  console.log("Strength training completed");
  yield "Cardio exercises";
  console.log("Cardio exercises completed");
  return "Gym workout complete!";
}
const workout = gymWorkout();
console.log(workout.next());
console.log(workout.next());
console.log(workout.next());
console.log(workout.next());
/////////

////////
function* bookReading() {   //22
  console.log("Starting book reading");
  yield "Reading chapter 1";
  console.log("Chapter 1 read");
  yield "Reading chapter 2";
  console.log("Chapter 2 read");
  yield "Reading chapter 3";
  console.log("Chapter 3 read");
  return "Book reading complete!";
}
const reading = bookReading();
console.log(reading.next());
console.log(reading.next());
console.log(reading.next());
console.log(reading.next());
/////////

////////
function* musicPractice() {   //23
  console.log("Starting music practice");
  yield "Practicing scales";
  console.log("Scales practiced");
  yield "Practicing chords";
  console.log("Chords practiced");
  yield "Practicing songs";
  console.log("Songs practiced");
  return "Music practice complete!";
}
const practice = musicPractice();
console.log(practice.next());
console.log(practice.next());
console.log(practice.next());
console.log(practice.next());
///////// 

////////
function* languageLearning() {   //24
  console.log("Starting language learning");
  yield "Learning vocabulary";
  console.log("Vocabulary learned");
  yield "Practicing grammar";
  console.log("Grammar practiced");
  yield "Conversing in the language";
  console.log("Conversed in the language");
  return "Language learning complete!";
} 
const learning = languageLearning();
console.log(learning.next());
console.log(learning.next());
console.log(learning.next());
console.log(learning.next());
/////////

/////////
function* paintingSession() {   //25  
  console.log("Starting painting session");
  yield "sketching the outline";
  console.log("Outline sketched");
  yield "binding the booke";
  console.log("Book bound");
  yield "painting the cover";
  console.log("Cover painted");
  return "Painting session complete!";
}
const painting = paintingSession();
console.log(painting.next());
console.log(painting.next());
console.log(painting.next());
console.log(painting.next());
/////////