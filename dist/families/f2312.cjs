const {createElement}=require("react");
const {LinearDevicesHeadphonesAlt2}=require("../icons/LinearDevicesHeadphonesAlt2.cjs");
const styles={linear:LinearDevicesHeadphonesAlt2};
function HeadphonesAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HeadphonesAlt2=HeadphonesAlt2;
