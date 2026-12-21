const {createElement}=require("react");
const {LinearBusinessLampDesk}=require("../icons/LinearBusinessLampDesk.cjs");
const styles={linear:LinearBusinessLampDesk};
function LampDesk({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LampDesk=LampDesk;
