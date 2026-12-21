const {createElement}=require("react");
const {LinearDevicesMouseAlt4}=require("../icons/LinearDevicesMouseAlt4.cjs");
const styles={linear:LinearDevicesMouseAlt4};
function MouseAlt4({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MouseAlt4=MouseAlt4;
