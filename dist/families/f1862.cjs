const {createElement}=require("react");
const {LinearArrowsForward}=require("../icons/LinearArrowsForward.cjs");
const styles={linear:LinearArrowsForward};
function Forward({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Forward=Forward;
