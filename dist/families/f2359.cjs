const {createElement}=require("react");
const {LinearDevicesMobile}=require("../icons/LinearDevicesMobile.cjs");
const styles={linear:LinearDevicesMobile};
function Mobile({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Mobile=Mobile;
