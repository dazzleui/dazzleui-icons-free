const {createElement}=require("react");
const {LinearDevicesMouse}=require("../icons/LinearDevicesMouse.cjs");
const styles={linear:LinearDevicesMouse};
function Mouse({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Mouse=Mouse;
