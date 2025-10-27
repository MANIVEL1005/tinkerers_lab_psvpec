
'use client';

import { useMemo } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { WorkshopCard } from "./components/workshop-card";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection } from 'firebase/firestore';
import type { ShowcaseWorkshop } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";


const categories = ["All", "Fabrication", "Electronics", "Software", "Creative"];

export default function WorkshopsPage() {
    const firestore = useFirestore();

    const workshopsQuery = useMemoFirebase(() => {
        if (!firestore) return null;
        return collection(firestore, 'showcaseWorkshops');
    }, [firestore]);

    const { data: workshops, isLoading } = useCollection<ShowcaseWorkshop>(workshopsQuery);

    const workshopsByCategory = useMemo(() => {
        if (!workshops) return {};
        return workshops.reduce((acc, workshop) => {
            if (!acc[workshop.category]) {
                acc[workshop.category] = [];
            }
            acc[workshop.category].push(workshop);
            return acc;
        }, {} as Record<string, ShowcaseWorkshop[]>);
    }, [workshops]);

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
        Workshops
      </h1>
      <p className="text-xl text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
        Level up your skills with our hands-on workshops led by experienced mentors and faculty.
      </p>

        {isLoading ? (
            <div>
                <div className="flex justify-center mb-8">
                    <Skeleton className="h-10 w-[500px]" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[...Array(3)].map((_, i) => (
                        <div key={i} className="space-y-4">
                            <Skeleton className="h-40 w-full" />
                        </div>
                    ))}
                </div>
            </div>
        ) : (
            <Tabs defaultValue="All" className="w-full">
                <TabsList className="grid w-full max-w-lg mx-auto grid-cols-5 mb-8">
                {categories.map((category) => (
                    <TabsTrigger key={category} value={category}>{category}</TabsTrigger>
                ))}
                </TabsList>
                
                <TabsContent value="All">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {workshops?.map((workshop) => (
                    <WorkshopCard key={workshop.id} workshop={workshop} />
                    ))}
                </div>
                </TabsContent>

                {categories.slice(1).map((category) => (
                <TabsContent key={category} value={category}>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {workshopsByCategory[category]?.map((workshop) => (
                        <WorkshopCard key={workshop.id} workshop={workshop} />
                        ))}
                    </div>
                     {(!workshopsByCategory[category] || workshopsByCategory[category].length === 0) && (
                        <div className="text-center py-16 text-muted-foreground col-span-full">
                            <p>No workshops found in this category.</p>
                        </div>
                    )}
                </TabsContent>
                ))}
            </Tabs>
        )}
    </div>
  );
}
