const {createElement}=require("react");
const {LinearArrowsRefreshCwAlt4}=require("../icons/LinearArrowsRefreshCwAlt4.cjs");
const styles={linear:LinearArrowsRefreshCwAlt4};
function RefreshCwAlt4({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.RefreshCwAlt4=RefreshCwAlt4;
