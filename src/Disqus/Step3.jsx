import React from 'react'
import pic from '../assets/pht2.avif'

const Step3 = () => {
  return (
    <div className='Step3'>
      <div className='pic'><img className='pict' src={pic} alt="" /></div>
      <div className='para'>
        <h1>More publishers trust us than any other audience <br/>engagement platform.</h1><br/><br/>
        <h3>With the deprecation of third-party cookies, the rise of the walled gardens, and the <br/> era of internet toxicity spurred by mis- and dis-information, it’s a challenging time to <br/> be a publisher.
        </h3><br/><br/><br/>
        All of these issues have potential impact on how publishers maintain a loyal, engaged community and <br/>generate revenue from quality content.<br/><br/>

Disqus is in business to preserve the future of audience engagement on the open internet. We are the <br/>largest audience engagement platform, used by hundreds of thousands of publishers that want to keep <br/>conversations and community on-site where they belong.<br/>
<br/>
Whether you’re a small blog or large media hub, Disqus connects you to millions of global users in our<br/> web-wide community network. Our suite of customizable, easy-to-implement tools gives your website a <br/>feature-rich comments system, advanced administration and moderation options, and other <br/>extensive community functions, helping you turn readership into revenue without the manual work.
      </div>
    </div>
  )
}

export default Step3
