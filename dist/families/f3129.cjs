const {createElement}=require("react");
const {LinearSecurityDoorOpen}=require("../icons/LinearSecurityDoorOpen.cjs");
const styles={linear:LinearSecurityDoorOpen};
function DoorOpen({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.DoorOpen=DoorOpen;
