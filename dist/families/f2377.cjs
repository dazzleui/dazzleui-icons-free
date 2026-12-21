const {createElement}=require("react");
const {LinearDevicesMouseAlt5}=require("../icons/LinearDevicesMouseAlt5.cjs");
const styles={linear:LinearDevicesMouseAlt5};
function MouseAlt5({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MouseAlt5=MouseAlt5;
