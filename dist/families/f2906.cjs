const {createElement}=require("react");
const {LinearMapsFlag}=require("../icons/LinearMapsFlag.cjs");
const styles={linear:LinearMapsFlag};
function Flag({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Flag=Flag;
