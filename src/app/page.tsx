"use client";
import Die from "@/components/Die";
import { generateNumber } from "@/utils/GenerateNumber";
import { useEffect, useState } from "react";

export default function Home() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const [dice, setDice] = useState(generateNumber);

  function hold(id: number) {
    setDice(oldDice => oldDice.map(die => die.id === id ? { ...die, isHeld: !die.isHeld } : die)
    )
  }

  const diceElement = dice.map((dieObject) =>
    <Die
      value={dieObject.value}
      key={dieObject.id}
      isHeld={dieObject.isHeld}
      hold={() => hold(dieObject.id)}
      id={dieObject.id}
    />
  );

  const newGame = dice.every(die => die.isHeld) && dice.every(die => die.value === dice[0].value)

  function rollDice() {
    if (newGame) {
      setDice(generateNumber)
    } else {
      setDice(oldDice => {
        return oldDice.map(die => {
          return die.isHeld ? die : { ...die, value: Math.ceil(Math.random() * 6) }
        })
      })
    }
  }





  return (
    <div>
      {isClient ? (
        <div>
          <h1 className=" font-bold text-2xl text-center">Tenzies</h1>
          <div className="text-center w-[300px] text-xs font-bold my-2">Roll until all dice are thr same, Click eash die to freeze it at its current value between rolls.</div>
          <div className="grid grid-cols-5 gap-5 my-5 text-xl font-bold">{diceElement}</div>
          <div className="flex justify-center items-center">
            <button
              type="submit"
              onClick={rollDice}
              className="border rounded-md py-2 px-3 bg-green-600 hover:bg-green-500 
              duration-300 hover:-translate-y-1 text-white"
            >
              {newGame ? 'New Game' : 'Roll'}
            </button>
          </div>
        </div>
      ) : (
        "Prerendered"
      )}
    </div>
  );
}
