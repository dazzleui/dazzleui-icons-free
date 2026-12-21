const {createElement}=require("react");
const {LinearSecurityDoorClosed}=require("../icons/LinearSecurityDoorClosed.cjs");
const styles={linear:LinearSecurityDoorClosed};
function DoorClosed({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DoorClosed=DoorClosed;
