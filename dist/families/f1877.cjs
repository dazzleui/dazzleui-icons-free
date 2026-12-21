const {createElement}=require("react");
const {LinearArrowsRefreshCwAlt2}=require("../icons/LinearArrowsRefreshCwAlt2.cjs");
const styles={linear:LinearArrowsRefreshCwAlt2};
function RefreshCwAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.RefreshCwAlt2=RefreshCwAlt2;
