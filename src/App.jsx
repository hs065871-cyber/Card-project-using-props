import React from 'react'
import Card from './component/Card'



const App = () => {
  const jobOpenings = [
  {
    brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRV6rSPNx32mysz4_Hvy3wjmUw-JQFvKDPDX0PdewdNKw&s",
    companyName: "Google",
    datePosted: "5 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: 45,
    location: "Bangalore, India"
  },
  {
    brandlogo: "https://pngdownload.io/wp-content/uploads/2023/12/Apple-Logo-Iconic-Tech-Brand-Symbol-PNG-Transparent-Representation-of-Innovation-and-Design-jpg.webp",
    companyName: "Apple",
    datePosted: "1 week ago",
    post: "iOS Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 60,
    location: "Hyderabad, India"
  },
  {
    brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnm5CmL80RwspTM5fccqQGnp3IgQGMPDKgkA&s",
    companyName: "Amazon",
    datePosted: "3 days ago",
    post: "Cloud Support Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: 40,
    location: "Chennai, India"
  },
  {
    brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrxgaUbCcqw1oOlnQw0pLC68NHCyRFHEZV9PElrCbB5w&s",
    companyName: "Meta",
    datePosted: "10 days ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 55,
    location: "Mumbai, India"
  },
  {
    brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsurz5fNFFUsYwMPDSkUzCbRDLwKQ9uN9hBQkMnR7IXg&s",
    companyName: "Netflix",
    datePosted: "2 weeks ago",
    post: "UI/UX Designer",
    tag1: "Contract",
    tag2: "Senior Level",
    pay: 70,
    location: "Remote"
  },
  {
    brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRw-4ES2uj0pFO2QXGaafpVq1dmfp1zy3vQarbe89LnsA&s",
    companyName: "Microsoft",
    datePosted: "6 days ago",
    post: "Data Analyst",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: 42,
    location: "Pune, India"
  },
  {
    brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMxLVJJuvYyDn1VkUPb_krGQk9bsX3y8yy0GwBb7Us2Q&s",
    companyName: "Tesla",
    datePosted: "8 days ago",
    post: "Embedded Systems Engineer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 65,
    location: "Bangalore, India"
  },
  {
    brandlogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS24RJ1tmWsFbphUo8Fw6mG5rrjbB9WhXQvnFLM0GvuFg&s",
    companyName: "IBM",
    datePosted: "4 days ago",
    post: "Cyber Security Analyst",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: 50,
    location: "Noida, India"
  },
  {
    brandlogo: "data:image/png;base64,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",
    companyName: "Oracle",
    datePosted: "9 days ago",
    post: "Database Administrator",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: 58,
    location: "Gurgaon, India"
  },
  {
    brandlogo: "https://images.seeklogo.com/logo-png/22/2/intel-logo-png_seeklogo-226413.png",
    companyName: "Intel",
    datePosted: "2 days ago",
    post: "Hardware Design Engineer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: 48,
    location: "Bangalore, India"
  }
  ];


  return (
    <div className='parent'>
      {jobOpenings.map(function(elem){
        return <Card company={elem.companyName} post={elem.post} tag1={elem.tag1} 
        tag2={elem.tag2} datePosted={elem.datePosted} pay={elem.pay} location={elem.location} brandlogo={elem.brandlogo}/>
      })}
    </div>
  )
}

export default App

