const {createElement}=require("react");
const {LinearTimeSnooze}=require("../icons/LinearTimeSnooze.cjs");
const styles={linear:LinearTimeSnooze};
function Snooze({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Snooze=Snooze;
