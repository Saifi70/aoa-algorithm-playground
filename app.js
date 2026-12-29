const $ = (id) => document.getElementById(id);
const state = { steps: [], index: 0, timer: null };
const isSearch = () => ["linear", "binary"].includes($("algorithm").value);

function parseValues() {
  const values = $("numbers").value.split(",").map(v => Number(v.trim()));
  if (!values.length || values.some(v => !Number.isInteger(v))) throw new Error("Enter comma-separated whole numbers.");
  if (values.length > 30) throw new Error("Use 30 numbers or fewer so the visualization stays readable.");
  return values;
}
function snapshot(arr, active = [], done = [], explanation = "") {
  return { arr: [...arr], active: [...active], done: [...done], explanation };
}
function linearSearch(a, target) {
  const s=[]; for(let i=0;i<a.length;i++){s.push(snapshot(a,[i],[],`Compare ${a[i]} with ${target}.`));if(a[i]===target){s.push(snapshot(a,[i],[i],`Found ${target} at index ${i} (zero-based).`));return s;}}
  s.push(snapshot(a,[],[],`${target} was not found.`));return s;
}
function binarySearch(input, target) {
  const a=[...input].sort((x,y)=>x-y),s=[];let lo=0,hi=a.length-1;
  s.push(snapshot(a,[],[],`Binary search requires sorted data. Sorted array: ${a.join(", ")}.`));
  while(lo<=hi){const mid=Math.floor((lo+hi)/2);s.push(snapshot(a,[mid],[],`Check middle index ${mid}: ${a[mid]}.`));if(a[mid]===target){s.push(snapshot(a,[mid],[mid],`Found ${target} at index ${mid} in the sorted array.`));return s;}if(a[mid]<target){lo=mid+1;s.push(snapshot(a,[],[],`${a[mid]} is smaller than ${target}; search the right half.`));}else{hi=mid-1;s.push(snapshot(a,[],[],`${a[mid]} is larger than ${target}; search the left half.`));}}
  s.push(snapshot(a,[],[],`${target} was not found in the sorted array.`));return s;
}
function bubbleSort(input){const a=[...input],s=[];for(let i=0;i<a.length;i++){let swapped=false;for(let j=0;j<a.length-i-1;j++){s.push(snapshot(a,[j,j+1],[],`Compare adjacent values ${a[j]} and ${a[j+1]}.`));if(a[j]>a[j+1]){[a[j],a[j+1]]=[a[j+1],a[j]];swapped=true;s.push(snapshot(a,[j,j+1],[],`Swap them because they are out of order.`));}}if(!swapped)break;}s.push(snapshot(a,[],a.map((_,i)=>i),"Array sorted."));return s;}
function selectionSort(input){const a=[...input],s=[];for(let i=0;i<a.length-1;i++){let min=i;for(let j=i+1;j<a.length;j++){s.push(snapshot(a,[min,j],[],`Find the smallest value in the unsorted portion.`));if(a[j]<a[min])min=j;}[a[i],a[min]]=[a[min],a[i]];s.push(snapshot(a,[i,min],[],`Place the minimum value ${a[i]} at index ${i}.`));}s.push(snapshot(a,[],a.map((_,i)=>i),"Array sorted."));return s;}
function insertionSort(input){const a=[...input],s=[];for(let i=1;i<a.length;i++){const key=a[i];let j=i-1;s.push(snapshot(a,[i],[],`Insert ${key} into the sorted left portion.`));while(j>=0&&a[j]>key){a[j+1]=a[j];s.push(snapshot(a,[j,j+1],[],`Shift ${a[j]} one position to the right.`));j--;}a[j+1]=key;s.push(snapshot(a,[j+1],[],`Place ${key} at index ${j+1}.`));}s.push(snapshot(a,[],a.map((_,i)=>i),"Array sorted."));return s;}
function mergeSort(input){const a=[...input],s=[];function sort(l,r){if(r-l<=1)return;const m=Math.floor((l+r)/2);sort(l,m);sort(m,r);const left=a.slice(l,m),right=a.slice(m,r);let i=0,j=0,k=l;while(i<left.length&&j<right.length){a[k]=left[i]<=right[j]?left[i++]:right[j++];s.push(snapshot(a,[k],[],`Merge the two sorted halves by choosing the smaller next value.`));k++;}while(i<left.length){a[k]=left[i++];s.push(snapshot(a,[k],[],"Copy the remaining left-half value."));k++;}while(j<right.length){a[k]=right[j++];s.push(snapshot(a,[k],[],"Copy the remaining right-half value."));k++;}}sort(0,a.length);s.push(snapshot(a,[],a.map((_,i)=>i),"Array sorted using divide and conquer."));return s;}
function quickSort(input){const a=[...input],s=[];function sort(lo,hi){if(lo>=hi)return;const pivot=a[hi];let i=lo;for(let j=lo;j<hi;j++){s.push(snapshot(a,[j,hi],[],`Compare ${a[j]} with pivot ${pivot}.`));if(a[j]<pivot){[a[i],a[j]]=[a[j],a[i]];s.push(snapshot(a,[i,j],[],"Move a value smaller than the pivot to the left."));i++;}}[a[i],a[hi]]=[a[hi],a[i]];s.push(snapshot(a,[i],[],"Place the pivot in its final position."));sort(lo,i-1);sort(i+1,hi);}sort(0,a.length-1);s.push(snapshot(a,[],a.map((_,i)=>i),"Array sorted using partitioning."));return s;}
function render(){const step=state.steps[state.index];if(!step)return;$("bars").innerHTML="";const max=Math.max(1,...step.arr.map(Math.abs));step.arr.forEach((v,i)=>{const bar=document.createElement("div");bar.className="bar"+(step.done.includes(i)?" done":step.active.includes(i)?" active":"");bar.style.height=`${Math.max(8,Math.abs(v)/max*185)}px`;bar.textContent=v;$("bars").appendChild(bar);});$("explanation").textContent=step.explanation;$("step-count").textContent=`Step ${state.index+1} of ${state.steps.length}`;$("previous").disabled=state.index===0;$("next").disabled=state.index===state.steps.length-1;$("play").disabled=state.steps.length<2;}
function stop(){if(state.timer){clearInterval(state.timer);state.timer=null;}$("play").textContent="Play";}
function run(){stop();try{const a=parseValues(),algo=$("algorithm").value,target=Number($("target").value);if(isSearch()&&!Number.isInteger(target))throw new Error("Enter a whole-number search target.");const runners={linear:()=>linearSearch(a,target),binary:()=>binarySearch(a,target),bubble:()=>bubbleSort(a),selection:()=>selectionSort(a),insertion:()=>insertionSort(a),merge:()=>mergeSort(a),quick:()=>quickSort(a)};state.steps=runners[algo]();state.index=0;render();$("message").textContent=`Generated ${state.steps.length} visualization steps.`;}catch(e){$("message").textContent=e.message;}}
$("algorithm").addEventListener("change",()=>{$("target-label").hidden=!isSearch();});
$("run").addEventListener("click",run);
$("random").addEventListener("click",()=>{$("numbers").value=Array.from({length:8},()=>Math.floor(Math.random()*90)+10).join(", ");run();});
$("reset").addEventListener("click",()=>{stop();state.steps=[];state.index=0;$("bars").innerHTML="";$("step-count").textContent="0 steps";$("explanation").textContent="The algorithm's explanation will appear here.";$("message").textContent="Choose an algorithm and press Run.";$("previous").disabled=$("next").disabled=$("play").disabled=true;});
$("previous").addEventListener("click",()=>{if(state.index>0){state.index--;render();}});
$("next").addEventListener("click",()=>{if(state.index<state.steps.length-1){state.index++;render();}});
$("play").addEventListener("click",()=>{if(state.timer){stop();return;}$("play").textContent="Pause";state.timer=setInterval(()=>{if(state.index>=state.steps.length-1){stop();return;}state.index++;render();},650);$("play").textContent="Pause";});
$("target-label").hidden=false;
