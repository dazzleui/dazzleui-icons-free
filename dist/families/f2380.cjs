const {createElement}=require("react");
const {LinearDevicesPlug}=require("../icons/LinearDevicesPlug.cjs");
const styles={linear:LinearDevicesPlug};
function Plug({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Plug=Plug;
