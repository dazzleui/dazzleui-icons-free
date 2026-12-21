const {createElement}=require("react");
const {LinearTimeClock}=require("../icons/LinearTimeClock.cjs");
const styles={linear:LinearTimeClock};
function Clock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Clock=Clock;
