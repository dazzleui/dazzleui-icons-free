const {createElement}=require("react");
const {LinearAutomotiveDrone}=require("../icons/LinearAutomotiveDrone.cjs");
const styles={linear:LinearAutomotiveDrone};
function Drone({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Drone=Drone;
