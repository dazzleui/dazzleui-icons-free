const {createElement}=require("react");
const {LinearDevicesTvAlt}=require("../icons/LinearDevicesTvAlt.cjs");
const styles={linear:LinearDevicesTvAlt};
function TvAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TvAlt=TvAlt;
