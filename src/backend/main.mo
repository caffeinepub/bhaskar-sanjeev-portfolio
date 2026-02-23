import Map "mo:core/Map";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Array "mo:core/Array";
import List "mo:core/List";

actor {
  type ContactSubmission = {
    name : Text;
    email : Text;
    subject : Text;
    message : Text;
    timestamp : Time.Time;
  };

  let submissions = Map.empty<Text, ContactSubmission>();
  var nextId = 0;

  public shared ({ caller }) func submitContactForm(name : Text, email : Text, subject : Text, message : Text) : async Bool {
    let id = nextId.toText();
    let submission : ContactSubmission = {
      name;
      email;
      subject;
      message;
      timestamp = Time.now();
    };
    submissions.add(id, submission);
    nextId += 1;
    true;
  };

  public query ({ caller }) func getAllSubmissions() : async [ContactSubmission] {
    submissions.values().toArray();
  };

  public query ({ caller }) func getCount() : async Nat {
    submissions.size();
  };

  public query ({ caller }) func getSubmissionById(id : Text) : async ?ContactSubmission {
    submissions.get(id);
  };
};
