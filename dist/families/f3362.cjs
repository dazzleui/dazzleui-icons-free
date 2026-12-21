const {createElement}=require("react");
const {LinearTimeClockSlash}=require("../icons/LinearTimeClockSlash.cjs");
const styles={linear:LinearTimeClockSlash};
function ClockSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.ClockSlash=ClockSlash;
