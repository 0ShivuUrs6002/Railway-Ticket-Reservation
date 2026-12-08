// BUG (intentional, for Experiment 5 failure demo):
// the submit event handler was removed, so the "Search Trains" button
// no longer does anything and the validation test must fail.
function searchTrains(from, to, date) {
  return "Train search requested from " + from + " to " + to + " on " + date;
}
