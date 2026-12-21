const {createElement}=require("react");
const {LinearDevicesWatchAlt2}=require("../icons/LinearDevicesWatchAlt2.cjs");
const styles={linear:LinearDevicesWatchAlt2};
function WatchAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.WatchAlt2=WatchAlt2;
