const {createElement}=require("react");
const {LinearDevicesMobileBolt}=require("../icons/LinearDevicesMobileBolt.cjs");
const styles={linear:LinearDevicesMobileBolt};
function MobileBolt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.MobileBolt=MobileBolt;
