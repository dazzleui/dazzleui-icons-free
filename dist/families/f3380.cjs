const {createElement}=require("react");
const {LinearTimeStopwatch10}=require("../icons/LinearTimeStopwatch10.cjs");
const styles={linear:LinearTimeStopwatch10};
function Stopwatch10({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Stopwatch10=Stopwatch10;
