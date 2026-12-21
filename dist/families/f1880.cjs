const {createElement}=require("react");
const {LinearArrowsRefreshCwAlt}=require("../icons/LinearArrowsRefreshCwAlt.cjs");
const styles={linear:LinearArrowsRefreshCwAlt};
function RefreshCwAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.RefreshCwAlt=RefreshCwAlt;
