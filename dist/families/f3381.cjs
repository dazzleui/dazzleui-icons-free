const {createElement}=require("react");
const {LinearTimeStopwatch}=require("../icons/LinearTimeStopwatch.cjs");
const styles={linear:LinearTimeStopwatch};
function Stopwatch({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Stopwatch=Stopwatch;
