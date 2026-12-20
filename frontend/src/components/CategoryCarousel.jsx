import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel';
import { Button } from './ui/button';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setSearchedQuery } from '@/redux/jobSlice';

const category = [
    "Frontend Developer",
    "Backend Developer",
    "Data Science",
    "Graphic Designer",
    "FullStack Developer"
]

const CategoryCarousel = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const searchJobHandler = (query) => {
        dispatch(setSearchedQuery(query));
        navigate("/browse");
    }

    return (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
            <div className="mb-6 text-center">
                <p className="text-sm font-semibold uppercase tracking-wider text-[#7D1C4A]">Explore by interest</p>
                <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">Find a role that fits your strengths</h2>
            </div>
            <Carousel className="mx-auto w-full max-w-4xl px-10">
                <CarouselContent className="-ml-3">
                    {
                        category.map((cat) => (
                            <CarouselItem key={cat} className="pl-3 sm:basis-1/2 lg:basis-1/3">
                                <Button onClick={()=>searchJobHandler(cat)} variant="outline" className="h-auto w-full whitespace-normal rounded-full border-slate-200 bg-white py-3 text-slate-700 hover:border-rose-200 hover:bg-rose-50 hover:text-[#7D1C4A]">{cat}</Button>
                            </CarouselItem>
                        ))
                    }
                </CarouselContent>
                <CarouselPrevious className="left-0" />
                <CarouselNext className="right-0" />
            </Carousel>
        </section>
    )
}

export default CategoryCarousel