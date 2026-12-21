const {createElement}=require("react");
const {LinearArrowsRefreshCcwAlt}=require("../icons/LinearArrowsRefreshCcwAlt.cjs");
const styles={linear:LinearArrowsRefreshCcwAlt};
function RefreshCcwAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.RefreshCcwAlt=RefreshCcwAlt;
