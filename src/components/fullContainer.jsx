import Mockup from '/src/assets/applewatch.png'

function fullContainer({ currentValue, setCurrentValue, setPreviousValue, setOperator, setFinalValue, calcolo }) {
    return (
        <>
            <div className="w-full min-h-screen bg-[#1b1b1b] flex justify-center items-center">
                <div className='w-[700px] h-[700px] flex justify-center items-center relative'>
                    <img className='w-full h-full' src={Mockup} alt="mockup-applewatch" />
                </div>
                <div className='absolute w-[200px] flex flex-col justify-center items-center'>
                    <div className='w-full h-[35px] flex justify-end items-center text-[#ffffff] text-[25px] pt-3 pr-4'>
                        <div>{currentValue}</div>
                    </div>
                    <div className='w-full h-auto p-2 text-[#ffffff] flex justify-center gap-x-2'>
                        <button onClick={() => {
                            setCurrentValue("");
                            setPreviousValue("");
                            setFinalValue("");
                        }} className='w-[40px] rounded-full bg-[#aaaaaa] text-[#000] flex justify-center items-center text-[18px] font-bold shadow-[0_3px_8px_rgba(0,0,0,0.50)]'>AC</button>
                        <button className='w-[40px] rounded-full bg-[#aaaaaa] text-[#000] flex justify-center items-center text-[18px] font-bold shadow-[0_3px_8px_rgba(0,0,0,0.50)]'>+/-</button>
                        <button className='w-[40px] rounded-full bg-[#aaaaaa] text-[#000] flex justify-center items-center text-[18px] font-bold shadow-[0_3px_8px_rgba(0,0,0,0.50)]'>%</button>
                        <button onClick={() => {
                            setPreviousValue(currentValue);
                            setOperator('/');
                            setCurrentValue("");
                        }} className='w-[40px] rounded-full bg-[#ff8800] font-bold text-[18px] flex justify-center items-center shadow-[0_3px_8px_rgba(0,0,0,0.50)]'>/</button>
                    </div>
                    <div className='w-full h-auto p-2 text-[#ffffff] flex justify-center gap-x-2'>
                        <button onClick={() => setCurrentValue(currentValue === "" ? "7" : currentValue + "7")} className='w-[40px] rounded-full bg-[#3c3636] hover:bg-[#ff8800] flex justify-center items-center text-[18px] shadow-[0_3px_8px_rgba(0,0,0,0.50)]'>7</button>
                        <button onClick={() => setCurrentValue(currentValue === "" ? "8" : currentValue + "8")} className='w-[40px] rounded-full bg-[#3c3636] hover:bg-[#ff8800] flex justify-center items-center text-[18px] shadow-[0_3px_8px_rgba(0,0,0,0.50)]'>8</button>
                        <button onClick={() => setCurrentValue(currentValue === "" ? "9" : currentValue + "9")} className='w-[40px] rounded-full bg-[#3c3636] hover:bg-[#ff8800] flex justify-center items-center text-[18px] shadow-[0_3px_8px_rgba(0,0,0,0.50)]'>9</button>
                        <button onClick={() => {
                            setPreviousValue(currentValue);
                            setOperator('*');
                            setCurrentValue("");
                        }}
                            className='w-[40px] rounded-full bg-[#ff8800] flex justify-center items-center text-[18px] font-bold shadow-[0_3px_8px_rgba(0,0,0,0.50)]'>*</button>
                    </div>
                    <div className='w-full h-auto p-2 text-[#ffffff] flex justify-center gap-x-2'>
                        <button onClick={() => setCurrentValue(currentValue === "" ? "4" : currentValue + "4")} className='w-[40px] rounded-full bg-[#3c3636] hover:bg-[#ff8800] flex justify-center items-center text-[18px] shadow-[0_3px_8px_rgba(0,0,0,0.50)]'>4</button>
                        <button onClick={() => setCurrentValue(currentValue === "" ? "5" : currentValue + "5")} className='w-[40px] rounded-full bg-[#3c3636] hover:bg-[#ff8800] flex justify-center items-center text-[18px] shadow-[0_3px_8px_rgba(0,0,0,0.50)]'>5</button>
                        <button onClick={() => setCurrentValue(currentValue === "" ? "6" : currentValue + "6")} className='w-[40px] rounded-full bg-[#3c3636] hover:bg-[#ff8800] flex justify-center items-center text-[18px] shadow-[0_3px_8px_rgba(0,0,0,0.50)]'>6</button>
                        <button onClick={() => {
                            setPreviousValue(currentValue);
                            setOperator('+');
                            setCurrentValue("");
                        }} className='w-[40px] rounded-full bg-[#ff8800] flex justify-center items-center text-[18px] font-bold shadow-[0_3px_8px_rgba(0,0,0,0.50)]'>+</button>
                    </div>
                    <div className='w-full h-auto p-2 text-[#ffffff] flex justify-center gap-x-2'>
                        <button onClick={() => setCurrentValue(currentValue === "" ? "1" : currentValue + "1")} className='w-[40px] rounded-full bg-[#3c3636] hover:bg-[#ff8800] flex justify-center items-center text-[18px] shadow-[0_3px_8px_rgba(0,0,0,0.50)]'>1</button>
                        <button onClick={() => setCurrentValue(currentValue === "" ? "2" : currentValue + "2")} className='w-[40px] rounded-full bg-[#3c3636] hover:bg-[#ff8800] flex justify-center items-center text-[18px] shadow-[0_3px_8px_rgba(0,0,0,0.50)]'>2</button>
                        <button onClick={() => setCurrentValue(currentValue === "" ? "3" : currentValue + "3")} className='w-[40px] rounded-full bg-[#3c3636] hover:bg-[#ff8800] flex justify-center items-center text-[18px] shadow-[0_3px_8px_rgba(0,0,0,0.50)]'>3</button>
                        <button onClick={() => {
                            setPreviousValue(currentValue);
                            setOperator('-');
                            setCurrentValue("");
                        }} className='w-[40px] rounded-full bg-[#ff8800] flex justify-center items-center text-[18px] font-bold shadow-[0_3px_8px_rgba(0,0,0,0.50)]'>-</button>
                    </div>
                    <div className='w-full h-auto p-2 text-[#ffffff] flex justify-center gap-x-2'>
                        <button onClick={() => setCurrentValue(currentValue === "" ? "0" : currentValue + "0")} className='w-[80px]  rounded-full bg-[#3c3636] hover:bg-[#ff8800] flex justify-center items-center text-[18px] shadow-[0_3px_8px_rgba(0,0,0,0.50)]'>0</button>
                        <button className='w-[40px] rounded-full bg-[#3c3636] hover:bg-[#ff8800] flex justify-center items-center text-[18px] font-bold shadow-[0_3px_8px_rgba(0,0,0,0.50)]'>.</button>
                        <button onClick={() => {
                            calcolo();
                        }}
                            className='w-[40px] rounded-full bg-[#ff8800] flex justify-center items-center text-[18px] font-bold shadow-[0_3px_8px_rgba(0,0,0,0.50)]'>=</button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default fullContainer