# This is a rate limit project

A minor backend project built with the intention of undrstanding how rate limits work
----

No external installations
# How the project works
1. Created an object to store the test users IP address who used the API.
2. Once your IP comes in it stored in the object with the IP as the object key and the IP count and time as where stored as values
3. If the API gets hit more than 5  times then a 429 (Too much request gets sent back) and you'll have to wait for 1min before given access
