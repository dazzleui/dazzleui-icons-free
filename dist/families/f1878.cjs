const {createElement}=require("react");
const {LinearArrowsRefreshCwAlt3}=require("../icons/LinearArrowsRefreshCwAlt3.cjs");
const styles={linear:LinearArrowsRefreshCwAlt3};
function RefreshCwAlt3({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.RefreshCwAlt3=RefreshCwAlt3;
