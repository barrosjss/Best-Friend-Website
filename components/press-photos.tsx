import Image from "next/image";
import { ImageOff } from "lucide-react";

interface PressPhoto {
  id: number;
  src: string;
  alt: string;
  title: string;
  description: string;
  date: string;
}

export function PressPhotos() {
  const photos: PressPhoto[] = [
    {
      id: 1,
      src: "/fotos/prensa/team-fomo.jpeg",
      alt: "Equipo fundador de FOMO",
      title: "Equipo Fundador de FOMO",
      description: "Consolidación del equipo fundador de FOMO, plataforma tecnológica innovadora para la creación y gestión de eventos.",
      date: "Febrero 2025"
    },
    {
      id: 2,
      src: "/fotos/prensa/evento-tecnologico.jpg",
      alt: "Participación en evento tecnológico internacional",
      title: "Conferencia Internacional de Tecnología",
      description: "Presentación en el evento tecnológico más importante del año, compartiendo conocimientos sobre desarrollo de software y emprendimiento.",
      date: "Enero 2025"
    },
    {
      id: 3,
      src: "/fotos/prensa/entrevista-podcast.jpg",
      alt: "Entrevista en podcast de tecnología",
      title: "Invitado Especial en Podcast Tech",
      description: "Participación como invitado especial en el podcast de tecnología más escuchado de Latinoamérica, hablando sobre innovación y tendencias tecnológicas.",
      date: "Diciembre 2024"
    },
    {
      id: 4,
      src: "/fotos/prensa/premio-innovacion.jpg",
      alt: "Reconocimiento a la innovación tecnológica",
      title: "Premio a la Innovación Tecnológica",
      description: "Reconocimiento por el desarrollo de soluciones tecnológicas innovadoras que están transformando la industria del software en la región.",
      date: "Noviembre 2024"
    },
    {
      id: 5,
      src: "/fotos/prensa/colaboracion-empresarial.jpg",
      alt: "Firma de colaboración con empresa líder",
      title: "Alianza Estratégica con Empresa Líder",
      description: "Firma de convenio de colaboración con una de las empresas tecnológicas más importantes del país para el desarrollo de proyectos conjuntos.",
      date: "Octubre 2024"
    }
  ];

  return (
    <section id="prensa" className="py-20 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="space-y-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-light">Prensa</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mt-2">
              Material de prensa disponible para medios y coberturas. Contacta a nuestro equipo para solicitar fotos en alta resolución o programar entrevistas.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {photos.map((photo) => (
              <div key={photo.id} className="group relative overflow-hidden rounded-xl border border-border/50 hover:border-primary/50 transition-all duration-300">
                <div className="aspect-square relative overflow-hidden bg-muted/50">
                  <div className="relative w-full h-full">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      priority={photo.id === 1}
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        const emptyState = target.parentElement?.querySelector('.empty-state');
                        if (emptyState) {
                          (emptyState as HTMLElement).style.display = 'flex';
                        }
                      }}
                    />
                    <div className="empty-state hidden absolute inset-0 flex-col items-center justify-center gap-3 p-4 text-center">
                      <ImageOff className="w-12 h-12 text-muted-foreground/50" />
                      <span className="text-sm text-muted-foreground">Imagen no disponible</span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent pointer-events-none transition-opacity duration-300 group-hover:opacity-80" />
                  </div>
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-medium">{photo.title}</h3>
                    <span className="text-sm text-muted-foreground">{photo.date}</span>
                  </div>
                  <p className="text-muted-foreground">{photo.description}</p>
                  <div className="pt-2">
                    <button 
                      className="inline-flex items-center text-sm text-primary hover:text-primary/80 transition-colors"
                      onClick={() => {
                        // Implementar descarga de imagen en alta resolución
                        const link = document.createElement('a');
                        link.href = photo.src;
                        link.download = `prensa-${photo.id}`;
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);
                      }}
                    >
                      <span>Descargar foto</span>
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
