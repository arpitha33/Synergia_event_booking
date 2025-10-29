/*
Event details-
title,desc,image,date, capacity
*/

let events=[]
//new event logic
events.push({
    title: "Hackathon",
    'desc': 'Hackathon for 24 hrs',
    'image':"",
     capacity:100,
     date: new Date('10/11/2025')
})

events.push({
    title: "Treasure Hunt",
    'desc': 'Treasure Hunt game for 3 hrs',
    'image':"",
     capacity:100,
     date: new Date('10/11/2025')
})
//update logic
let eventIndex=events.findIndex((event)=>event.title==='Treasure Hunt')
events[eventIndex]={
    title: "TH EVENT",
    'desc': 'Treasure Hunt game for 3 hrs',
    'image':"",
     capacity:100,
     date: new Date('10/11/2025')
}
console.log(events)