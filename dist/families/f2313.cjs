const {createElement}=require("react");
const {LinearDevicesHeadphonesAlt}=require("../icons/LinearDevicesHeadphonesAlt.cjs");
const styles={linear:LinearDevicesHeadphonesAlt};
function HeadphonesAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HeadphonesAlt=HeadphonesAlt;
