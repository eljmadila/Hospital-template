interface Heroprops {
    id: string,
    image: string,
    title: string,
    description: string 
}

const heros: Heroprops[] = [
    {
        id: '1',
        image: 'https://plus.unsplash.com/premium_photo-1681843126728-04eab730febe?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        title: 'Compassionate Care, Every Step of the Way',
        description: 'Our dedicated team of doctors and specialists is committed to providing world-class healthcare tailored to your needs, 24 hours a day.'
    },
    {
        id: '2',
        image: 'https://images.unsplash.com/photo-1504813184591-01572f98c85f?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        title: 'Advanced Technology, Trusted Expertise',
        description: 'From diagnostics to surgery, we combine state-of-the-art medical technology with decades of clinical experience to keep you and your family healthy.'
    },
    {
        id: '3',
        image: 'https://plus.unsplash.com/premium_photo-1658506671316-0b293df7c72b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        title: 'Your Health, Our Priority',
        description: 'Book an appointment today and experience healthcare designed around you — fast, reliable, and always within reach.'
    }
]

export default heros