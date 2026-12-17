function About() {
  return (
    <div>
      <h1 className="mb-4 text-center text-2xl font-bold">About Me</h1>
      <img src="images/bio.png" alt="Vinh Khang Diep" className="mx-auto mb-4 h-40 w-32 object-cover" />
      <p className="mx-auto max-w-2xl text-center">
        My name is Vinh, and I am a senior at Oakland Technical High School.
        I was born in Vietnam and moved to the United States when I was nine years old.
        In my free time, I enjoy playing sports, going to the gym, and spending time with friends.
        Next year, I hope to attend college and major in biomedical engineering.
      </p>
      <p className="mt-4 text-center text-blue-200">
        <strong>Interests</strong> • Working out, engineering, traveling, technology, and food
      </p>

      <h2 className="mt-8 mb-4 text-center text-xl font-bold">My Favorite Places</h2>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="bg-blue-950 p-5">
          <h3 className="font-bold">Gypsy’s Trattoria Italiana</h3>
          <p className="my-3">I love the pasta here in Berkeley. It’s cheap, and the portions are so big I sometimes can’t finish mine.</p>
          <a className="text-blue-200 underline" href="https://www.google.com/maps?cid=7403483326909399731">View on Google Maps</a>
        </div>
        <div className="bg-blue-950 p-5">
          <h3 className="font-bold">San Leandro Public Library</h3>
          <p className="my-3">I come here to get my schoolwork done. It’s quiet and peaceful, so I can concentrate.</p>
          <a className="text-blue-200 underline" href="https://www.google.com/maps?cid=1913929661613162372">View on Google Maps</a>
        </div>
        <div className="bg-blue-950 p-5">
          <h3 className="font-bold">ChaHalo, Berkeley</h3>
          <p className="my-3">If it’s your first time at ChaHalo, I’d recommend the jasmine green tea. I love how refreshing it tastes and how the jasmine smells.</p>
          <a className="text-blue-200 underline" href="https://www.google.com/maps?cid=9373395654119502549">View on Google Maps</a>
        </div>
      </div>
    </div>
  )
}

export default About
