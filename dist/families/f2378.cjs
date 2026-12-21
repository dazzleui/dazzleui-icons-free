const {createElement}=require("react");
const {LinearDevicesMouseAlt}=require("../icons/LinearDevicesMouseAlt.cjs");
const styles={linear:LinearDevicesMouseAlt};
function MouseAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MouseAlt=MouseAlt;
