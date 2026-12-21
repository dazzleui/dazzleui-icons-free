const {createElement}=require("react");
const {LinearArrowsRefreshCcwAlt2}=require("../icons/LinearArrowsRefreshCcwAlt2.cjs");
const styles={linear:LinearArrowsRefreshCcwAlt2};
function RefreshCcwAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.RefreshCcwAlt2=RefreshCcwAlt2;
