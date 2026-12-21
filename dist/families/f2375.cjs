const {createElement}=require("react");
const {LinearDevicesMouseAlt3}=require("../icons/LinearDevicesMouseAlt3.cjs");
const styles={linear:LinearDevicesMouseAlt3};
function MouseAlt3({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MouseAlt3=MouseAlt3;
