const {createElement}=require("react");
const {LinearArrowsRefreshCcw}=require("../icons/LinearArrowsRefreshCcw.cjs");
const styles={linear:LinearArrowsRefreshCcw};
function RefreshCcw({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.RefreshCcw=RefreshCcw;
