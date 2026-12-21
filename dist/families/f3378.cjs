const {createElement}=require("react");
const {LinearTimeRefreshCcwClock}=require("../icons/LinearTimeRefreshCcwClock.cjs");
const styles={linear:LinearTimeRefreshCcwClock};
function RefreshCcwClock({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.RefreshCcwClock=RefreshCcwClock;
