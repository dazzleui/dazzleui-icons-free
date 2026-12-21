const {createElement}=require("react");
const {LinearDevicesTvAlt1}=require("../icons/LinearDevicesTvAlt1.cjs");
const styles={linear:LinearDevicesTvAlt1};
function TvAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.TvAlt1=TvAlt1;
