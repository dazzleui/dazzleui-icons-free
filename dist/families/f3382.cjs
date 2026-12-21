const {createElement}=require("react");
const {LinearTimeTimer}=require("../icons/LinearTimeTimer.cjs");
const styles={linear:LinearTimeTimer};
function Timer({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Timer=Timer;
