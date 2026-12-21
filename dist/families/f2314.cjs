const {createElement}=require("react");
const {LinearDevicesHeadphones}=require("../icons/LinearDevicesHeadphones.cjs");
const styles={linear:LinearDevicesHeadphones};
function Headphones({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Headphones=Headphones;
