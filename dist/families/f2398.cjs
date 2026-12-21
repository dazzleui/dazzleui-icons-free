const {createElement}=require("react");
const {LinearDevicesWatchAlt1}=require("../icons/LinearDevicesWatchAlt1.cjs");
const styles={linear:LinearDevicesWatchAlt1};
function WatchAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.WatchAlt1=WatchAlt1;
