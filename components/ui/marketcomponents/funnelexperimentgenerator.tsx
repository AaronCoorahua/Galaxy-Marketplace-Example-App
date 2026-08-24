import {
    Dialog,
    DialogContent,
    DialogTrigger,
} from "@/components/ui/dialog"
import React, { useState, useEffect, useRef, useContext } from "react";
import LoginContext from "@/utils/contexts/login";
import { useFlagsmith } from "flagsmith/react";
import { v4 as uuidv4 } from 'uuid';

// NOTA IMPORTANTE: este generador simulaba un funnel experiment usando
// client.track() de LaunchDarkly, que registra eventos custom con valores
// de métrica en su dashboard de experimentación. Flagsmith no tiene un
// SDK API equivalente para eventos custom, así que las llamadas track()
// se eliminan: el flag SIGUE evaluándose y ramificando la lógica, pero
// ya no queda ningún resultado registrado en Flagsmith para analizar.
export default function FunnelExperimentGenerator() {
    const client = useFlagsmith();
    const { loginUser } = useContext(LoginContext);
    const [expGenerator, setExpGenerator] = useState(false);
    const [progress, setProgress] = useState(0);
    const updateContext = async () => {
        await loginUser('user-'+uuidv4(), 'user-'+uuidv4()+'@launchmail.io');
    }

    useEffect(() => {
        if (expGenerator) {
            generateResults();
        }
    }, [expGenerator]);

    const generateResults = async () => {
        setProgress(0);
        setExpGenerator(true);

        for (let i = 0; i < 500; i++) {

            let flagvariation = client?.getValue("store_attention_callout", { fallback: "New Items" });

            if (flagvariation === "Final Hours!") {
                console.log('final hours')
            }
            if (flagvariation === "Sale") {
                console.log('sale')
            }
            if (flagvariation === "New Items") {
                console.log('new items')
            }

            // El árbol de stage1..stage4 original solo determinaba qué
            // eventos se trackeaban en LaunchDarkly para armar el funnel.
            // Sin API de tracking de eventos en Flagsmith, ese árbol ya no
            // tiene ningún efecto observable, así que se eliminó junto con
            // las variables metric1..4 y totalPrice que solo alimentaban
            // esas llamadas. La única lógica real que sigue funcionando es
            // la evaluación del flag (flagvariation) arriba.
            setProgress((prevProgress) => prevProgress + (1 / 500) * 100);
            await new Promise(resolve => setTimeout(resolve, 100));
            await updateContext();
        }
        setExpGenerator(false);
        await loginUser('user', 'user@launchmail.io')
    }

    return (

        <Dialog>
            <DialogTrigger asChild>
                <p className="font-bold font-sohnelight text-lg">Funnel Results Generator</p>
            </DialogTrigger>
            <DialogContent>
                {expGenerator ? (
                    <div className="flex justify-center items-center h-52">
                        <div className=" font-bold font-sohne justify-center items-center text-xl">
                            Generating Data
                            <br />
                            <div className="flex items-center mt-2 justify-center">
                                <p>{progress.toFixed(0)}% Complete</p>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="flex justify-center text-xl font-bold items-center h-full">
                        <button onClick={() => setExpGenerator(true)} className="mt-2 bg-gradient-experimentation p-2 rounded-sm hover:text-black hover:brightness-125 text-white">
                            Generate Funnel Experiment Results
                        </button>
                    </div>
                )}
            </DialogContent>
        </Dialog>


    )

}