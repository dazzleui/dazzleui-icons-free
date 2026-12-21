const {createElement}=require("react");
const {LinearDevicesTv}=require("../icons/LinearDevicesTv.cjs");
const styles={linear:LinearDevicesTv};
function Tv({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Tv=Tv;
