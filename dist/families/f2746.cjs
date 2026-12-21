const {createElement}=require("react");
const {LinearFilmVideoCctv}=require("../icons/LinearFilmVideoCctv.cjs");
const styles={linear:LinearFilmVideoCctv};
function Cctv({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Cctv=Cctv;
