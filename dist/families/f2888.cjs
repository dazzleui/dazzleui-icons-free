const {createElement}=require("react");
const {LinearImagesHexagonImage}=require("../icons/LinearImagesHexagonImage.cjs");
const styles={linear:LinearImagesHexagonImage};
function HexagonImage({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.HexagonImage=HexagonImage;
